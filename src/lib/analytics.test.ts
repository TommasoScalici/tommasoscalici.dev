import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from 'vitest';

import { trackEvent, waitForPixelFlush } from './analytics';

interface CustomWindow extends Omit<Window, 'ttq' | 'gtag' | 'fbq'> {
    gtag: Mock;
    fbq: Mock;
    ttq: {
        track: Mock;
        enableCookie: Mock;
        disableCookie: Mock;
        load: Mock;
        page: Mock;
        [key: string]: unknown;
    };
}

declare let window: CustomWindow;

describe('analytics', () => {
    beforeEach(() => {
        const mockGtag = vi.fn();
        const mockFbq = vi.fn();
        const mockTtqTrack = vi.fn();

        let storage: Record<string, string> = {
            'user-consent': JSON.stringify({
                analytics: true,
                marketing: true,
                updatedAt: Date.now(),
            }),
        };
        let sessionStore: Record<string, string> = {};

        vi.stubGlobal('localStorage', {
            getItem: vi.fn((key: string) => storage[key] ?? null),
            setItem: vi.fn((key: string, value: string) => {
                storage[key] = value;
            }),
            removeItem: vi.fn((key: string) => {
                // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
                delete storage[key];
            }),
            clear: vi.fn(() => {
                storage = {};
            }),
        });

        vi.stubGlobal('sessionStorage', {
            getItem: vi.fn((key: string) => sessionStore[key] ?? null),
            setItem: vi.fn((key: string, value: string) => {
                sessionStore[key] = value;
            }),
            removeItem: vi.fn((key: string) => {
                // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
                delete sessionStore[key];
            }),
            clear: vi.fn(() => {
                sessionStore = {};
            }),
        });

        vi.stubGlobal('window', {
            gtag: mockGtag,
            fbq: mockFbq,
            ttq: {
                track: mockTtqTrack,
            },
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('should track generic events to all platforms when both consents are granted', () => {
        trackEvent('view_item', { content_name: 'Test Item' });

        expect(window.gtag).toHaveBeenCalledWith('event', 'view_item', {
            content_name: 'Test Item',
        });
        expect(window.fbq).toHaveBeenCalledWith('track', 'ViewContent', {
            content_name: 'Test Item',
        });
        expect(window.ttq.track).toHaveBeenCalledWith('ViewContent', { content_name: 'Test Item' });
    });

    it('should respect granular analytics-only consent', () => {
        localStorage.setItem(
            'user-consent',
            JSON.stringify({ analytics: true, marketing: false, updatedAt: Date.now() }),
        );
        trackEvent('view_item', { content_name: 'Portfolio Visit' });

        expect(window.gtag).toHaveBeenCalled();
        expect(window.fbq).not.toHaveBeenCalled();
        expect(window.ttq.track).not.toHaveBeenCalled();
    });

    it('should respect granular marketing-only consent', () => {
        localStorage.setItem(
            'user-consent',
            JSON.stringify({ analytics: false, marketing: true, updatedAt: Date.now() }),
        );
        trackEvent('view_item', { content_name: 'Landing Visit' });

        expect(window.gtag).not.toHaveBeenCalled();
        expect(window.fbq).toHaveBeenCalled();
        expect(window.ttq.track).toHaveBeenCalled();
    });

    it('should NOT track to any platform when consent is denied', () => {
        localStorage.setItem('user-consent', 'denied');
        trackEvent('view_item', { content_name: 'Test Item' });

        expect(window.gtag).not.toHaveBeenCalled();
        expect(window.fbq).not.toHaveBeenCalled();
        expect(window.ttq.track).not.toHaveBeenCalled();
    });

    it('should map click_deep_link to correct platform events', () => {
        trackEvent('click_deep_link');

        expect(window.fbq).toHaveBeenCalledWith('track', 'ClickButton', undefined);
        expect(window.ttq.track).toHaveBeenCalledWith('ClickButton', {});
    });

    it('should map select_content to correct platform events', () => {
        trackEvent('select_content', { content_name: 'Apple Music' });

        expect(window.gtag).toHaveBeenCalledWith('event', 'select_content', {
            content_name: 'Apple Music',
        });
        expect(window.fbq).toHaveBeenCalledWith('track', 'ViewContent', {
            content_name: 'Apple Music',
        });
        expect(window.ttq.track).toHaveBeenCalledWith('ViewContent', {
            content_name: 'Apple Music',
        });
    });

    it('should handle missing platforms gracefully', () => {
        vi.stubGlobal('window', {});
        expect(() => {
            trackEvent('view_item');
        }).not.toThrow();
    });

    it('should transform content_ids for TikTok', () => {
        trackEvent('view_item', { content_ids: ['123', '456'] });

        expect(window.ttq.track).toHaveBeenCalledWith('ViewContent', {
            content_ids: ['123', '456'],
            content_id: '123',
        });
    });

    it('should NOT track TikTok if traffic origin is meta', () => {
        sessionStorage.setItem('traffic_origin', 'meta');
        trackEvent('view_item');

        expect(window.gtag).toHaveBeenCalled();
        expect(window.fbq).toHaveBeenCalled();
        expect(window.ttq.track).not.toHaveBeenCalled();
    });

    it('should NOT track Meta if traffic origin is tiktok', () => {
        sessionStorage.setItem('traffic_origin', 'tiktok');
        trackEvent('view_item');

        expect(window.gtag).toHaveBeenCalled();
        expect(window.ttq.track).toHaveBeenCalled();
        expect(window.fbq).not.toHaveBeenCalled();
    });
});

describe('waitForPixelFlush', () => {
    let storage: Record<string, string>;
    let sessionStore: Record<string, string>;

    beforeEach(() => {
        vi.useFakeTimers();
        storage = {
            'user-consent': JSON.stringify({
                analytics: true,
                marketing: true,
                updatedAt: Date.now(),
            }),
        };
        sessionStore = {};

        vi.stubGlobal('localStorage', {
            getItem: vi.fn((key: string) => storage[key] ?? null),
            setItem: vi.fn((key: string, value: string) => {
                storage[key] = value;
            }),
            removeItem: vi.fn((key: string) => {
                // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
                delete storage[key];
            }),
            clear: vi.fn(() => {
                storage = {};
            }),
        });

        vi.stubGlobal('sessionStorage', {
            getItem: vi.fn((key: string) => sessionStore[key] ?? null),
            setItem: vi.fn((key: string, value: string) => {
                sessionStore[key] = value;
            }),
            removeItem: vi.fn((key: string) => {
                // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
                delete sessionStore[key];
            }),
            clear: vi.fn(() => {
                sessionStore = {};
            }),
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it('returns immediately without loading pixel when marketing consent is missing', async () => {
        const loadFbPixel = vi.fn(() => Promise.resolve(true));
        vi.stubGlobal('window', { __loadFbPixel: loadFbPixel });

        storage['user-consent'] = JSON.stringify({
            analytics: true,
            marketing: false,
            updatedAt: Date.now(),
        });
        await waitForPixelFlush();
        expect(loadFbPixel).not.toHaveBeenCalled();

        storage['user-consent'] = 'denied';
        await waitForPixelFlush();
        expect(loadFbPixel).not.toHaveBeenCalled();

        storage['user-consent'] = 'pending';
        await waitForPixelFlush();
        expect(loadFbPixel).not.toHaveBeenCalled();
    });

    it('returns immediately when traffic_origin is tiktok', async () => {
        const loadFbPixel = vi.fn(() => Promise.resolve(true));
        vi.stubGlobal('window', { __loadFbPixel: loadFbPixel });
        sessionStore.traffic_origin = 'tiktok';

        await waitForPixelFlush();
        expect(loadFbPixel).not.toHaveBeenCalled();
    });

    it('awaits __loadFbPixel and flushDelayMs when SDK is not yet loaded', async () => {
        const loadFbPixel = vi.fn(() => Promise.resolve(true));
        vi.stubGlobal('window', {
            fbq: vi.fn(),
            __loadFbPixel: loadFbPixel,
        });

        let resolved = false;
        const promise = waitForPixelFlush({ sdkTimeoutMs: 1500, flushDelayMs: 300 }).then(() => {
            resolved = true;
        });

        await Promise.resolve();
        await Promise.resolve();
        expect(loadFbPixel).toHaveBeenCalledTimes(1);
        expect(resolved).toBe(false);

        await vi.advanceTimersByTimeAsync(299);
        expect(resolved).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        await promise;
        expect(resolved).toBe(true);
    });

    it('skips flushDelayMs when __loadFbPixel resolves false', async () => {
        const loadFbPixel = vi.fn(() => Promise.resolve(false));
        vi.stubGlobal('window', {
            fbq: vi.fn(),
            __loadFbPixel: loadFbPixel,
        });

        let resolved = false;
        const promise = waitForPixelFlush({ sdkTimeoutMs: 1500, flushDelayMs: 300 }).then(() => {
            resolved = true;
        });

        await promise;
        expect(loadFbPixel).toHaveBeenCalledTimes(1);
        expect(resolved).toBe(true);
    });

    it('resolves cleanly at sdkTimeoutMs if __loadFbPixel never settles', async () => {
        const loadFbPixel = vi.fn(() => new Promise<boolean>(() => undefined));
        vi.stubGlobal('window', {
            fbq: vi.fn(),
            __loadFbPixel: loadFbPixel,
        });

        let resolved = false;
        const promise = waitForPixelFlush({ sdkTimeoutMs: 1500, flushDelayMs: 300 }).then(() => {
            resolved = true;
        });

        await vi.advanceTimersByTimeAsync(1499);
        expect(resolved).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        await promise;
        expect(resolved).toBe(true);
    });

    it('skips __loadFbPixel and waits only flushDelayMs when fbq.callMethod is ready', async () => {
        const loadFbPixel = vi.fn(() => Promise.resolve(true));
        const fbqMock = Object.assign(vi.fn(), { callMethod: vi.fn() });
        vi.stubGlobal('window', {
            fbq: fbqMock,
            __loadFbPixel: loadFbPixel,
        });

        let resolved = false;
        const promise = waitForPixelFlush({ sdkTimeoutMs: 1500, flushDelayMs: 300 }).then(() => {
            resolved = true;
        });

        expect(loadFbPixel).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(300);
        await promise;
        expect(resolved).toBe(true);
    });
});
