import { hasAnalyticsConsent, hasMarketingConsent } from './consent';

export type EventName = 'view_item' | 'select_content' | 'click_deep_link';

interface EventData {
    [key: string]: string | number | boolean | undefined | string[];
    content_name?: string;
    content_ids?: string[];
    content_type?: string;
}

const EVENT_MAP: Record<EventName, { fb: string; tt: string }> = {
    view_item: { fb: 'ViewContent', tt: 'ViewContent' },
    select_content: { fb: 'ViewContent', tt: 'ViewContent' },
    click_deep_link: { fb: 'ClickButton', tt: 'ClickButton' },
};

function getTrafficOrigin(): string | null {
    try {
        const stored = sessionStorage.getItem('traffic_origin');
        if (stored) return stored;
    } catch {
        // Ignore sessionStorage errors
    }
    return window.__trafficOrigin ?? null;
}

/**
 * Unified tracking function respecting granular GDPR consent preferences.
 */
export const trackEvent = (eventName: EventName, data?: EventData) => {
    if (typeof window === 'undefined') return;

    // 1. Google Analytics 4 (only with analytics consent)
    if (hasAnalyticsConsent() && typeof window.gtag === 'function') {
        window.gtag('event', eventName, data);
    }

    // 2. Marketing Pixels (only with explicit marketing consent)
    if (!hasMarketingConsent()) return;

    const trafficOrigin = getTrafficOrigin();

    if (trafficOrigin !== 'tiktok' && typeof window.fbq === 'function') {
        const fbName = EVENT_MAP[eventName].fb;
        window.fbq('track', fbName, data);
    }

    if (trafficOrigin !== 'meta' && window.ttq && typeof window.ttq.track === 'function') {
        const ttName = EVENT_MAP[eventName].tt;
        const ttData = { ...data };

        if (Array.isArray(ttData.content_ids) && ttData.content_ids.length > 0) {
            ttData.content_id = ttData.content_ids[0];
        }

        window.ttq.track(ttName, ttData);
    }
};

export interface PixelFlushOptions {
    sdkTimeoutMs?: number;
    flushDelayMs?: number;
}

/**
 * Ensures the Meta Pixel SDK has finished loading and gives pending network
 * requests a short flush window before a mobile deep-link app switch.
 */
export const waitForPixelFlush = async (options?: PixelFlushOptions): Promise<void> => {
    if (typeof window === 'undefined') return;
    if (!hasMarketingConsent()) return;

    const trafficOrigin = getTrafficOrigin();
    if (trafficOrigin === 'tiktok') return;

    const sdkTimeoutMs = options?.sdkTimeoutMs ?? 1500;
    const flushDelayMs = options?.flushDelayMs ?? 300;

    let sdkReady = typeof window.fbq?.callMethod === 'function';

    if (!sdkReady && typeof window.__loadFbPixel === 'function') {
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        try {
            sdkReady = await Promise.race([
                window.__loadFbPixel(),
                new Promise<boolean>((resolve) => {
                    timeoutId = setTimeout(() => {
                        resolve(false);
                    }, sdkTimeoutMs);
                }),
            ]);
        } catch {
            sdkReady = false;
        } finally {
            if (timeoutId !== undefined) {
                clearTimeout(timeoutId);
            }
        }
    }

    if (sdkReady && flushDelayMs > 0) {
        await new Promise<void>((resolve) => {
            setTimeout(resolve, flushDelayMs);
        });
    }
};
