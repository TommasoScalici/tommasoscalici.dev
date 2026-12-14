---
title: 'AlNetto - Privacy Policy'
description: 'Privacy Policy, GDPR compliance, local-first architecture, and Google API Services User Data Policy disclosure for AlNetto.'
---

<p class="text-sm text-muted">Last updated: December 13, 2026</p>

This Privacy Policy describes how personal information and user data are handled by the Android application **AlNetto** ("the App"), developed by **Tommaso Scalici** ("Data Controller").

AlNetto is built on a **local-first and privacy-by-design** architecture: all financial data is entered manually and stays on your device in Guest Mode by default. No open-banking credentials or third-party financial aggregators are required or used.

<hr class="my-8 border-surface" />

## 1. Data Controller & Application Information

- **Application Name:** AlNetto
- **Application Home Page:** <a href="https://tommasoscalici.dev/apps/alnetto/">https://tommasoscalici.dev/apps/alnetto/</a>
- **Developer / Data Controller:** Tommaso Scalici
- **Developer Website:** <a href="https://tommasoscalici.dev" target="_blank" rel="noopener noreferrer">https://tommasoscalici.dev</a>
- **Support & Privacy Email:** <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>

<hr class="my-8 border-surface" />

## 2. Local-First Storage & Guest Mode (Default)

By default, AlNetto operates natively in **Guest Mode**:

- **No account required:** You can use core features—tracking recurring fixed expenses and monthly budgets—without signing in.
- **On-device SQLite storage:** All records are stored locally on your device using Drift (SQLite). Zero financial data leaves your device in Guest Mode.
- **User-controlled backups:** Manual backup and export remain available in open formats (JSON/CSV) under your exclusive control.

<hr class="my-8 border-surface" />

## 3. Optional Google Sign-In & EU Cloud Sync

For users who opt into cross-device synchronization, AlNetto provides optional **Google SSO** via Firebase Authentication and protected storage in **Google Cloud Firestore** hosted in the **`europe-west1` (European Union)** region.

### Google Scopes & Data Accessed

When you explicitly sign in with Google, the App requests standard authentication scopes (`openid`, `profile`, `email`):

- Your unique Google User ID (UID)
- Your email address
- Your display name and profile picture URL (used solely to display your active account in settings)

### Security Safeguards

- **Encrypted in transit and at rest:** All communications use HTTPS/TLS, and data stored in Firestore is encrypted at rest using Google Cloud managed keys.
- **Strict per-user isolation:** Database security rules ensure that only your authenticated account (`request.auth.uid == userId`) can access, modify, or delete your synchronized records.

### Google API Services User Data Policy Disclosure

> **AlNetto's use and transfer to any other app of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.**

### No Commercialization, Profiling, or AI Training

- We **never** sell, rent, license, or trade Google user data or personal financial records to third parties or data brokers.
- We **do not** use your data for targeted advertising or commercial profiling.
- We **do not** use your data to train generalized AI or machine learning models.

<hr class="my-8 border-surface" />

## 4. Cloud Services & Opt-In Telemetry

- **Firebase App Check (Active by Default):** Used exclusively to verify app integrity and protect backend services against abuse. No financial records or advertising identifiers are processed for this purpose.
- **Firebase Crashlytics (Opt-In Only):** Stability and crash reporting remain **disabled by default** and are activated only with your explicit GDPR consent inside the App.
- **Firebase Analytics (Opt-In Only, No `AD_ID`):** Anonymous usage statistics remain **disabled by default** and strictly opt-in. The Android Advertising ID (`AD_ID`) permission is permanently stripped.
- **Assistive AI Features (If Enabled):** Any optional AI-assisted features routed through Firebase AI / Gemini Enterprise Agent Platform process requests ephemerally over TLS with zero persistent retention and zero model training on your data.

<hr class="my-8 border-surface" />

## 5. Legal Bases (GDPR Art. 6)

- **Contractual necessity / Performance of a service (Art. 6(1)(b)):** Providing core budgeting features and optional cross-device cloud sync when requested by you.
- **Consent (Art. 6(1)(a)):** Optional telemetry (Crashlytics and anonymous Analytics) and any optional AI-assisted processing.
- **Legitimate interest (Art. 6(1)(f)):** App integrity and abuse prevention via Firebase App Check.

<hr class="my-8 border-surface" />

## 6. Data Retention & Deletion

- **Cloud data:** Retained in `europe-west1` only for as long as your account remains active.
- **In-app deletion:** You can permanently delete your account and synchronized cloud records directly from the App settings.
- **Detailed guide:** Follow our <a href="/apps/alnetto/data-deletion/">Data Deletion Instructions</a> page.
- **Revoking Google access:** Manage permissions anytime at <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account Permissions</a>.

<hr class="my-8 border-surface" />

## 7. Your Rights (GDPR)

Under Regulation (EU) 2016/679 (GDPR), you have the right to access, rectify, erase, restrict, object to processing, request portability, withdraw consent at any time, and lodge a complaint with a supervisory authority (such as the Italian _Garante per la protezione dei dati personali_).

To exercise these rights, email <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>.

<hr class="my-8 border-surface" />

## 8. Changes to This Policy

This Privacy Policy may be updated as AlNetto evolves. Any changes will be published here with an updated revision date. For license and usage terms, see our <a href="/apps/alnetto/terms-of-service/">Terms of Service</a>.
