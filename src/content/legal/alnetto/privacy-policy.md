---
title: 'AlNetto - Privacy Policy'
description: 'Privacy Policy, GDPR compliance, local-first architecture, AlNetto PRO waitlist, and Google API Services User Data Policy disclosure for AlNetto.'
---

<p class="text-sm text-muted">Last updated: December 22, 2026</p>

This Privacy Policy describes how personal information and user data are handled by the Android application **AlNetto** ("the App"), developed by **Tommaso Scalici** ("Data Controller").

AlNetto is built on a **local-first and privacy-by-design** architecture: all financial data is entered manually and stays on your device in Guest Mode by default. No open-banking credentials or third-party financial aggregators are required or used.

<hr class="my-8 border-surface" />

## 1. Data Controller & Application Information

- **Application Name:** AlNetto
- **Application Home Page:** [https://tommasoscalici.dev/apps/alnetto/](https://tommasoscalici.dev/apps/alnetto/)
- **Developer / Data Controller:** Tommaso Scalici
- **Developer Website:** [https://tommasoscalici.dev](https://tommasoscalici.dev)
- **Support & Privacy Email:** [contact@tommasoscalici.dev](mailto:contact@tommasoscalici.dev)

<hr class="my-8 border-surface" />

## 2. Local-First Storage & Guest Mode (Default)

By default, AlNetto operates natively in **Guest Mode**:

- **No account required:** You can use core features—tracking recurring fixed expenses, variable bills, Safe to Spend ("Al Netto") calculations, 12-month cashflow projections, local reminders, and the Home Screen widget—without signing in.
- **Private on-device storage:** All records are stored locally on your device inside Android's **private app storage** (protected by the device's system-level encryption). **Android Auto Backup and device-to-device transfer are explicitly disabled** to prevent automatic uploads of your financial database to Google Drive. Zero financial data leaves your device in Guest Mode.
- **User-controlled manual backups:** Manual backup, export, and import are available in open formats (**JSON, CSV, and native Excel `.xlsx`**). Manually exported files are **not encrypted** and remain under your exclusive control.

<hr class="my-8 border-surface" />

## 3. Optional Google Sign-In, EU Cloud Sync & PRO Waitlist

In **AlNetto**, multi-device cloud synchronization and assistive AI features belong to the **AlNetto PRO** plan, which is currently **Coming Soon / Early Access** via a **free waitlist** with **no active payments or Google Play Billing**.

For users who sign in optionally via **Google Sign-In** (Firebase Authentication), cloud data is hosted on **European Union servers (Google Cloud EU)**.

### Google Account Data Accessed

When you explicitly sign in with Google, the App requests only basic Google profile information:

- Your unique Google User ID
- Your email address
- Your display name and profile picture URL (used solely to display your active account in settings)

### AlNetto PRO Waitlist (Early Access)

If you choose to join the free **AlNetto PRO** Early Access waitlist from inside the App, the following information is stored on European Union servers (Google Cloud EU):

- **Data stored:** Account identifier, email address, display name, app language and version, signup context, and registration/update timestamps.
- **Purpose:** Notifying you when AlNetto PRO launches and analyzing aggregate demand for upcoming PRO features.
- **Legal basis:** Consent (**Art. 6(1)(a) GDPR**).
- **Immediate withdrawal:** You can withdraw your consent and delete your waitlist entry immediately at any time inside the App from the **AlNetto PRO** panel (**"Leave waitlist"**), or automatically by deleting your account.

### Security Safeguards

- **Encrypted in transit and at rest:** All communications use HTTPS/TLS, and cloud data is encrypted at rest using Google Cloud managed keys.
- **Strict per-user isolation:** Database security rules ensure that only your authenticated account can access, modify, or delete your synchronized records or waitlist registration.

### Google API Services User Data Policy Disclosure

> **AlNetto's use and transfer to any other app of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.**

### No Commercialization, Profiling, or AI Training

- We **never** sell, rent, license, or trade Google user data or personal financial records to third parties or data brokers.
- We **do not** use your data for targeted advertising or commercial profiling.
- We **do not** use your data to train generalized AI or machine learning models.

<hr class="my-8 border-surface" />

## 4. Cloud Services & Opt-In Telemetry

On first launch (including in **Guest Mode**), AlNetto displays a **GDPR consent screen** with **both telemetry checkboxes disabled by default**:

- **Firebase App Check (Active by Default):** Used exclusively to verify app integrity and protect backend services against abuse. No financial records or advertising identifiers are processed for this purpose.
- **Firebase Crashlytics (Opt-In Only):** Stability and crash reporting remain **disabled by default** and are activated only with your explicit consent. Crashlytics can be enabled independently.
- **Firebase Analytics (Opt-In Only, No Advertising ID):** Anonymous usage statistics remain **disabled by default** and strictly opt-in. Anonymous usage statistics can only be enabled alongside **Firebase Crashlytics** crash reporting. The Android Advertising ID is permanently disabled and never collected.
- **Managing consent:** Both telemetry preferences can be modified or withdrawn at any time in **Settings → Privacy**.
- **Assistive AI Features (Upcoming AlNetto PRO):** Upcoming optional AI-assisted features processed on **European Union servers (Google Cloud EU)** handle requests ephemerally over TLS with zero persistent retention and zero model training on your data. Before any request is sent, **automatic on-device scrubbing** removes potential personal identifiers (IBANs, payment card numbers, email addresses, Italian Tax Codes / _Codice Fiscale_, VAT numbers / _Partita IVA_, and phone numbers).

<hr class="my-8 border-surface" />

## 5. Legal Bases (GDPR Art. 6)

- **Contractual necessity / Performance of a service (Art. 6(1)(b)):** Providing core budgeting features and optional cross-device cloud sync when requested by you.
- **Consent (Art. 6(1)(a)):** Registration on the **AlNetto PRO** waitlist, optional telemetry (Crashlytics and anonymous Analytics), and upcoming optional AI-assisted processing.
- **Legitimate interest (Art. 6(1)(f)):** App integrity and abuse prevention via Firebase App Check.

<hr class="my-8 border-surface" />

## 6. Data Retention & Deletion

- **Cloud data:** Retained on European Union servers only for as long as your account or PRO waitlist registration remains active.
- **In-app deletion & waitlist removal:** You can leave the waitlist immediately from the **AlNetto PRO** panel (**"Leave waitlist"**) without deleting your account, or permanently delete your account, all synchronized cloud data, your PRO waitlist registration, and local device data directly from **Settings → Account → Delete Account**.
- **Detailed guide:** Follow our [Data Deletion Instructions](/apps/alnetto/data-deletion/) page.
- **Revoking Google access:** Manage permissions anytime at [Google Account Permissions](https://myaccount.google.com/permissions).

<hr class="my-8 border-surface" />

## 7. Your Rights (GDPR)

Under Regulation (EU) 2016/679 (GDPR), you have the right to access, rectify, erase, restrict, object to processing, request portability, withdraw consent at any time, and lodge a complaint with a supervisory authority (such as the Italian _Garante per la protezione dei dati personali_).

To exercise these rights, email [contact@tommasoscalici.dev](mailto:contact@tommasoscalici.dev).

<hr class="my-8 border-surface" />

## 8. Changes to This Policy

This Privacy Policy may be updated as AlNetto evolves. Any changes will be published here with an updated revision date. For license and usage terms, see our [Terms of Service](/apps/alnetto/terms-of-service/).
