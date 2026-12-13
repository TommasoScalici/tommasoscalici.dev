/* eslint-disable */
(() => {
    const config = window.ANALYTICS_CONFIG || {};
    const { gaId, fbPixelId, tiktokPixelId } = config;
    const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000;

    function readConsentPreferences() {
        try {
            const raw = localStorage.getItem('user-consent');
            if (!raw || raw === 'pending') return { analytics: false, marketing: false };
            if (raw === 'granted') return { analytics: true, marketing: true };
            if (raw === 'denied') return { analytics: false, marketing: false };
            const parsed = JSON.parse(raw);
            if (
                parsed &&
                typeof parsed.analytics === 'boolean' &&
                typeof parsed.marketing === 'boolean' &&
                typeof parsed.updatedAt === 'number'
            ) {
                if (Date.now() - parsed.updatedAt > CONSENT_TTL_MS) {
                    localStorage.removeItem('user-consent');
                    return { analytics: false, marketing: false };
                }
                return parsed;
            }
        } catch (e) {}
        return { analytics: false, marketing: false };
    }

    const initialPrefs = readConsentPreferences();

    // Detect traffic origin in memory (never write sessionStorage before marketing consent)
    const urlParams = new URL(window.location.href).searchParams;
    const utmSource = urlParams.get('utm_source')?.toLowerCase() || '';
    const fbclid = urlParams.get('fbclid');
    const ttclid = urlParams.get('ttclid');

    let trafficOrigin = null;
    try {
        trafficOrigin = sessionStorage.getItem('traffic_origin');
    } catch (e) {}

    if (!trafficOrigin) {
        if (
            ['facebook', 'fb', 'ig', 'instagram', 'meta'].includes(utmSource) ||
            fbclid ||
            /facebook|instagram/i.test(document.referrer)
        ) {
            trafficOrigin = 'meta';
        } else if (
            ['tiktok', 'tt'].includes(utmSource) ||
            ttclid ||
            /tiktok/i.test(document.referrer)
        ) {
            trafficOrigin = 'tiktok';
        }
    }

    if (trafficOrigin) {
        window.__trafficOrigin = trafficOrigin;
        if (initialPrefs.marketing) {
            try {
                sessionStorage.setItem('traffic_origin', trafficOrigin);
            } catch (e) {}
        }
    }

    // Shared SDK Deferred Loader
    var sdkLoaded = false;
    var sdkLoadCallbacks = [];
    function triggerSDKLoads() {
        if (sdkLoaded) return;
        sdkLoaded = true;
        for (var i = 0; i < sdkLoadCallbacks.length; i++) {
            try {
                sdkLoadCallbacks[i]();
            } catch (e) {}
        }
    }
    function scheduleSDKLoad(fn) {
        sdkLoadCallbacks.push(fn);
        if ('requestIdleCallback' in window) {
            requestIdleCallback(triggerSDKLoads, { timeout: 2000 });
        } else {
            setTimeout(triggerSDKLoads, 150);
        }
    }
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (evt) {
        window.addEventListener(evt, triggerSDKLoads, { once: true, passive: true });
    });

    // --- Google Analytics 4 ---
    if (gaId) {
        window.dataLayer = window.dataLayer || [];
        function gtag() {
            window.dataLayer.push(arguments);
        }
        window.gtag = gtag;

        var analyticsStatus = initialPrefs.analytics ? 'granted' : 'denied';
        var marketingStatus = initialPrefs.marketing ? 'granted' : 'denied';

        gtag('consent', 'default', {
            ad_storage: marketingStatus,
            ad_user_data: marketingStatus,
            ad_personalization: marketingStatus,
            analytics_storage: analyticsStatus,
            wait_for_update: 500,
        });

        gtag('js', new Date());

        var isLocalhost = Boolean(
            window.location.hostname === 'localhost' ||
            window.location.hostname === '127.0.0.1' ||
            window.location.hostname.endsWith('.local'),
        );

        var gtagConfig = {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            restricted_data_processing: true,
        };

        if (!isLocalhost) {
            gtagConfig.transport_url = window.location.origin + '/metrics';
        }

        gtag('config', gaId, gtagConfig);

        window.__loadGaScript = function () {
            if (document.querySelector('script[src*="gtag/js?id=' + gaId + '"]')) return;
            var script = document.createElement('script');
            script.type = 'text/javascript';
            script.async = true;
            script.crossOrigin = 'anonymous';
            script.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
            var firstScript = document.getElementsByTagName('script')[0];
            if (firstScript && firstScript.parentNode) {
                firstScript.parentNode.insertBefore(script, firstScript);
            } else {
                document.head.appendChild(script);
            }
        };

        if (initialPrefs.analytics) {
            scheduleSDKLoad(window.__loadGaScript);
        }
    }

    // --- Meta Pixel (Spotify landings only) ---
    if (fbPixelId && trafficOrigin !== 'tiktok') {
        !(function (f) {
            if (f.fbq) return;
            var n = (f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            });
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = !0;
            n.version = '2.0';
            n.queue = [];
        })(window);

        var fbLoadPromise = null;
        window.__loadFbPixel = function () {
            if (typeof window.fbq === 'function' && typeof window.fbq.callMethod === 'function') {
                return Promise.resolve(true);
            }
            if (fbLoadPromise) return fbLoadPromise;

            fbLoadPromise = new Promise(function (resolve) {
                var existing = document.querySelector('script[src*="fbevents.js"]');
                if (existing) {
                    existing.addEventListener(
                        'load',
                        function () {
                            resolve(true);
                        },
                        { once: true },
                    );
                    existing.addEventListener(
                        'error',
                        function () {
                            resolve(false);
                        },
                        { once: true },
                    );
                    return;
                }

                var t = document.createElement('script');
                t.async = true;
                t.src = 'https://connect.facebook.net/en_US/fbevents.js';
                t.onload = function () {
                    resolve(true);
                };
                t.onerror = function () {
                    resolve(false);
                };
                var s = document.getElementsByTagName('script')[0];
                if (s && s.parentNode) {
                    s.parentNode.insertBefore(t, s);
                } else {
                    document.head.appendChild(t);
                }
            });

            return fbLoadPromise;
        };

        if (!initialPrefs.marketing) {
            fbq('consent', 'revoke');
            fbq('set', 'autoConfig', false, fbPixelId);
            fbq('init', fbPixelId);
        } else {
            fbq('consent', 'grant');
            fbq('set', 'autoConfig', false, fbPixelId);
            fbq('init', fbPixelId);
            fbq('track', 'PageView');

            scheduleSDKLoad(function () {
                window.__loadFbPixel();
            });
        }
    }

    // --- TikTok Pixel (Spotify landings only) ---
    if (tiktokPixelId && trafficOrigin !== 'meta') {
        !(function (w, t) {
            w.TiktokAnalyticsObject = t;
            var ttq = (w[t] = w[t] || []);
            ((ttq.methods = [
                'page',
                'track',
                'identify',
                'instances',
                'debug',
                'on',
                'off',
                'once',
                'ready',
                'alias',
                'group',
                'enableCookie',
                'disableCookie',
            ]),
                (ttq.setAndDefer = function (t, e) {
                    t[e] = function () {
                        t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
                    };
                }));
            for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
            ((ttq.instance = function (t) {
                for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)
                    ttq.setAndDefer(e, ttq.methods[n]);
                return e;
            }),
                (ttq.load = function (e, n) {
                    var i = 'https://analytics.tiktok.com/i18n/pixel/events.js';
                    ((ttq._i = ttq._i || {}),
                        (ttq._i[e] = []),
                        (ttq._i[e]._u = i),
                        (ttq._t = ttq._t || {}),
                        (ttq._t[e] = +new Date()),
                        (ttq._o = ttq._o || {}),
                        (ttq._o[e] = n || {}));
                    scheduleSDKLoad(function () {
                        var o = document.createElement('script');
                        ((o.type = 'text/javascript'),
                            (o.async = !0),
                            (o.src = i + '?sdkid=' + e + '&lib=' + t));
                        var a = document.getElementsByTagName('script')[0];
                        a.parentNode.insertBefore(o, a);
                    });
                }));

            if (initialPrefs.marketing) {
                ttq.enableCookie();
                ttq.load(tiktokPixelId, { auto_collect: false });
                ttq.page();
            } else {
                ttq.disableCookie();
            }
        })(window, 'ttq');
    }

    // --- Back/Forward Cache Compatibility ---
    window.addEventListener('pageshow', function (event) {
        if (!event.persisted) return;
        var prefs = readConsentPreferences();
        if (prefs.analytics && gaId && typeof window.gtag === 'function') {
            window.gtag('event', 'page_view');
        }
        if (
            prefs.marketing &&
            fbPixelId &&
            window.__trafficOrigin !== 'tiktok' &&
            typeof window.fbq === 'function'
        ) {
            window.fbq('track', 'PageView');
        }
        if (prefs.marketing && tiktokPixelId && window.__trafficOrigin !== 'meta' && window.ttq) {
            window.ttq.page();
        }
    });
})();
