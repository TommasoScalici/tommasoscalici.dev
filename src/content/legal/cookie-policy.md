---
title: 'Cookie Policy'
description: 'Details on technical localStorage/sessionStorage keys, cookieless analytics, and optional opt-in cookies on tommasoscalici.dev.'
---

Last updated: December 13, 2026

This Cookie Policy explains how **tommasoscalici.dev** uses browser storage (`localStorage` / `sessionStorage`), cookieless analytics, and optional cookies.

## 1. Technical Storage (Essential — No Consent Required)

These keys are stored locally in your browser strictly to remember UI preferences and your privacy choice:

| Key                  | Storage          | Purpose                                                                 | Duration                 |
| :------------------- | :--------------- | :---------------------------------------------------------------------- | :----------------------- |
| `theme`              | `localStorage`   | Stores dark/light theme preference                                      | Persistent until cleared |
| `lang`               | `localStorage`   | Stores preferred language (`en` / `it`)                                 | Persistent until cleared |
| `user-consent`       | `localStorage`   | Stores granular consent choices (`analytics`, `marketing`, `updatedAt`) | **180 days (6 months)**  |
| `lang-switch-scroll` | `sessionStorage` | Preserves scroll offset during language switch                          | Current tab session      |
| `lang-switch-hash`   | `sessionStorage` | Preserves section hash during language switch                           | Current tab session      |

## 2. Cookieless Analytics

- **Cloudflare Web Analytics (RUM):** Collects aggregate performance and traffic metrics without storing cookies or personal identifiers in your browser.

## 3. Optional Analytical Cookies (Opt-In Only)

- **Google Analytics 4 (GA4):** Activated **only** if you grant Analytics consent. May set first-party cookies such as `_ga` and `_ga_*` to compute aggregate traffic metrics with ad personalization disabled.

## 4. Optional Marketing & Profiling Cookies (Opt-In, Music Landings Only)

These technologies are **never** loaded on the main portfolio, `/uses/`, or `/apps/*`. They may be activated **exclusively** on `/prog`, `/lofi`, and `/jrpg` when you explicitly grant Marketing consent:

- **Meta Pixel (`_fbp`, `_fbc`):** Measures reach and effectiveness of music release campaigns.
- **TikTok Pixel (`_ttp`, `_tt_enable_cookie`):** Measures conversions for TikTok music campaigns.
- **`traffic_origin` (`sessionStorage`):** Written **only after** Marketing consent is granted to isolate Meta vs. TikTok attribution within the current tab.

## 5. Managing & Revoking Preferences

- **On-site control:** Click **Cookie Preferences** in the footer (or the cookie icon in the header) at any time to review, accept, or revoke consent.
- **Automatic cleanup:** Revoking consent immediately clears tracking cookies (`_ga*`, `_gid`, `_gat`, `_fbp`, `_fbc`, `_ttp`, `_tt_enable_cookie`) and `sessionStorage.traffic_origin`.
- **Browser controls:** You can also manage or erase cookies and site storage directly from your browser settings.

## 6. Contact

For questions about cookies or privacy, email <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>. See also the <a href="/privacy-policy/">Privacy Policy</a>.
