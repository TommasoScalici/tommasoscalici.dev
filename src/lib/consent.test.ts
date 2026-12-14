import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from 'vitest';

import {
    CONSENT_STORAGE_KEY,
    CONSENT_TTL_MS,
    getConsent,
    getConsentPreferences,
    hasAnalyticsConsent,
    hasMarketingConsent,
    setConsent,
    setConsentPreferences,
} from './consent';

describe('consent', () => {
    let store: Record<string, string>;
    let sessionStore: Record<string, string>;
    let removeItemMock: Mock;
    let sessionRemoveMock: Mock;
    let dispatchEventMock: Mock;

    beforeEach(() => {
        store = {};
        sessionStore = {};

        const setItemMock = vi.fn((key: string, value: string) => {
            store[key] = value;
        });
        const getItemMock = vi.fn((key: string) => store[key] ?? null);
        removeItemMock = vi.fn((key: string) => {
            // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
            delete store[key];
        });

        sessionRemoveMock = vi.fn((key: string) => {
            // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
            delete sessionStore[key];
        });

        dispatchEventMock = vi.fn();

        vi.stubGlobal('localStorage', {
            getItem: getItemMock,
            setItem: setItemMock,
            removeItem: removeItemMock,
        });

        vi.stubGlobal('sessionStorage', {
            getItem: vi.fn((key: string) => sessionStore[key] ?? null),
            setItem: vi.fn((key: string, value: string) => {
                sessionStore[key] = value;
            }),
            removeItem: sessionRemoveMock,
        });

        vi.stubGlobal('window', {
            dispatchEvent: dispatchEventMock,
            location: { hostname: 'tommasoscalici.dev' },
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it('returns "pending" and null preferences by default', () => {
        expect(getConsent()).toBe('pending');
        expect(getConsentPreferences()).toBeNull();
        expect(hasAnalyticsConsent()).toBe(false);
        expect(hasMarketingConsent()).toBe(false);
    });

    it('supports legacy string values for backwards compatibility', () => {
        store[CONSENT_STORAGE_KEY] = 'granted';
        expect(getConsent()).toBe('granted');
        expect(hasAnalyticsConsent()).toBe(true);
        expect(hasMarketingConsent()).toBe(true);

        store[CONSENT_STORAGE_KEY] = 'denied';
        expect(getConsent()).toBe('denied');
        expect(hasAnalyticsConsent()).toBe(false);
        expect(hasMarketingConsent()).toBe(false);
    });

    it('stores and reads granular preferences', () => {
        setConsentPreferences({ analytics: true, marketing: false });

        expect(getConsent()).toBe('granted');
        expect(hasAnalyticsConsent()).toBe(true);
        expect(hasMarketingConsent()).toBe(false);

        const prefs = getConsentPreferences();
        expect(prefs?.analytics).toBe(true);
        expect(prefs?.marketing).toBe(false);
        expect(typeof prefs?.updatedAt).toBe('number');
    });

    it('expires stored preferences after CONSENT_TTL_MS (180 days)', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-01-01T00:00:00.000Z'));

        setConsentPreferences({ analytics: true, marketing: true });
        expect(getConsent()).toBe('granted');

        vi.advanceTimersByTime(CONSENT_TTL_MS + 1000);
        expect(getConsent()).toBe('pending');
        expect(removeItemMock).toHaveBeenCalledWith(CONSENT_STORAGE_KEY);
    });

    it('clears traffic_origin from sessionStorage when marketing consent is denied/revoked', () => {
        sessionStore.traffic_origin = 'meta';
        setConsentPreferences({ analytics: true, marketing: false });

        expect(sessionRemoveMock).toHaveBeenCalledWith('traffic_origin');
        expect(sessionStore.traffic_origin).toBeUndefined();
    });

    it('dispatches "consent-update" event on setConsent and setConsentPreferences', () => {
        setConsent('granted');
        setConsent('denied');
        setConsent('pending');

        expect(dispatchEventMock).toHaveBeenCalledTimes(3);
        for (const call of dispatchEventMock.mock.calls) {
            expect((call[0] as Event).type).toBe('consent-update');
        }
    });
});
