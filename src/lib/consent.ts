export type ConsentStatus = 'granted' | 'denied' | 'pending';

export interface ConsentPreferences {
    readonly analytics: boolean;
    readonly marketing: boolean;
    readonly updatedAt: number;
}

export const CONSENT_STORAGE_KEY = 'user-consent';
export const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000; // 180 days (6 months)
const TRAFFIC_ORIGIN_KEY = 'traffic_origin';

const ANALYTICS_COOKIE_PREFIXES = ['_ga', '_gid', '_gat'] as const;
const MARKETING_COOKIE_PREFIXES = ['_fbp', '_fbc', '_ttp', '_tt_enable_cookie'] as const;

function safeGetStorage(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function safeSetStorage(key: string, value: string): void {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Ignore storage write errors (e.g., restricted private browsing)
    }
}

function safeRemoveStorage(key: string): void {
    try {
        localStorage.removeItem(key);
    } catch {
        // Ignore storage removal errors
    }
}

function isValidPreferences(value: unknown): value is ConsentPreferences {
    if (typeof value !== 'object' || value === null) return false;
    const record = value as Record<string, unknown>;
    return (
        typeof record.analytics === 'boolean' &&
        typeof record.marketing === 'boolean' &&
        typeof record.updatedAt === 'number' &&
        Number.isFinite(record.updatedAt)
    );
}

function expireCookie(name: string): void {
    if (typeof document === 'undefined') return;
    const expires = 'Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = `${name}=; expires=${expires}; path=/; SameSite=Lax`;

    const hostname = typeof window !== 'undefined' ? window.location.hostname : undefined;
    if (!hostname || hostname === 'localhost' || hostname === '127.0.0.1') return;

    document.cookie = `${name}=; expires=${expires}; path=/; domain=.${hostname}; SameSite=Lax`;

    const parts = hostname.split('.');
    if (parts.length > 2) {
        const apexDomain = parts.slice(-2).join('.');
        document.cookie = `${name}=; expires=${expires}; path=/; domain=.${apexDomain}; SameSite=Lax`;
    }
}

export function clearTrackingCookies(options: { analytics: boolean; marketing: boolean }): void {
    if (options.marketing) {
        try {
            if (typeof sessionStorage !== 'undefined') {
                sessionStorage.removeItem(TRAFFIC_ORIGIN_KEY);
            }
        } catch {
            // Ignore sessionStorage errors
        }
    }

    if (typeof document === 'undefined' || !document.cookie) return;

    const prefixes: string[] = [];
    if (options.analytics) prefixes.push(...ANALYTICS_COOKIE_PREFIXES);
    if (options.marketing) prefixes.push(...MARKETING_COOKIE_PREFIXES);
    if (prefixes.length === 0) return;

    const cookies = document.cookie.split(';');
    for (const rawCookie of cookies) {
        const name = rawCookie.split('=')[0]?.trim();
        if (!name) continue;
        if (prefixes.some((prefix) => name === prefix || name.startsWith(prefix))) {
            expireCookie(name);
        }
    }
}

export function getConsentPreferences(): ConsentPreferences | null {
    if (typeof window === 'undefined') return null;

    const raw = safeGetStorage(CONSENT_STORAGE_KEY);
    if (!raw || raw === 'pending') return null;

    // Legacy string compatibility
    if (raw === 'granted') {
        return { analytics: true, marketing: true, updatedAt: Date.now() };
    }
    if (raw === 'denied') {
        return { analytics: false, marketing: false, updatedAt: Date.now() };
    }

    try {
        const parsed: unknown = JSON.parse(raw);
        if (!isValidPreferences(parsed)) return null;

        if (Date.now() - parsed.updatedAt > CONSENT_TTL_MS) {
            safeRemoveStorage(CONSENT_STORAGE_KEY);
            return null;
        }

        return parsed;
    } catch {
        return null;
    }
}

export const getConsent = (): ConsentStatus => {
    const prefs = getConsentPreferences();
    if (!prefs) return 'pending';
    return prefs.analytics || prefs.marketing ? 'granted' : 'denied';
};

export const hasAnalyticsConsent = (): boolean => {
    return getConsentPreferences()?.analytics === true;
};

export const hasMarketingConsent = (): boolean => {
    return getConsentPreferences()?.marketing === true;
};

export const setConsentPreferences = (prefs: { analytics: boolean; marketing: boolean }): void => {
    if (typeof window === 'undefined') return;

    const payload: ConsentPreferences = {
        analytics: prefs.analytics,
        marketing: prefs.marketing,
        updatedAt: Date.now(),
    };

    safeSetStorage(CONSENT_STORAGE_KEY, JSON.stringify(payload));

    if (!prefs.analytics || !prefs.marketing) {
        clearTrackingCookies({
            analytics: !prefs.analytics,
            marketing: !prefs.marketing,
        });
    }

    window.dispatchEvent(new Event('consent-update'));
};

export const setConsent = (status: ConsentStatus): void => {
    if (typeof window === 'undefined') return;

    if (status === 'granted') {
        setConsentPreferences({ analytics: true, marketing: true });
        return;
    }

    if (status === 'denied') {
        setConsentPreferences({ analytics: false, marketing: false });
        return;
    }

    safeRemoveStorage(CONSENT_STORAGE_KEY);
    clearTrackingCookies({ analytics: true, marketing: true });
    window.dispatchEvent(new Event('consent-update'));
};
