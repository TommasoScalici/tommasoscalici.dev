---
title: 'AlNetto - Data Deletion Instructions'
description: 'Step-by-step instructions to permanently delete your AlNetto account, PRO waitlist entry, EU cloud records, and local SQLite data.'
---

<p class="text-sm text-muted">Last updated: December 16, 2026</p>

If you want to permanently delete your **AlNetto** account, leave the PRO waitlist, or erase your data, follow the instructions below:

### Option 1: In-App Account Deletion (Recommended)

1. Open **AlNetto** on your Android device.
2. Go to **Settings → Account**.
3. Select **Delete Account** and complete the required **recent Google re-authentication** for security.

Upon confirmation (this operation is irreversible; export a manual backup in **JSON, CSV, or `.xlsx`** beforehand if you wish to keep a copy):

- Your Google session is signed out and your Firebase Authentication account is permanently deleted.
- Your user profile and all synchronized records in **`users/{uid}`** on **Google Cloud Firestore (`europe-west1`)** are permanently erased.
- Any AlNetto PRO waitlist registration in **`pro_waitlist/{uid}`** (`europe-west1`) is deleted.
- The local Drift (SQLite) database on your device is wiped.
- All scheduled local reminders are canceled and the Android Home Screen widget is cleared.

### Leaving Only the PRO Waitlist (Without Deleting Your Account)

If you only want to remove yourself from the **AlNetto PRO** waitlist while keeping your account and local data intact:

1. Open the **AlNetto PRO** panel inside the App.
2. Tap **"Leave waitlist"**.
3. Your **`pro_waitlist/{uid}`** entry in `europe-west1` is removed immediately.

### Option 2: Revoke Google Account Access

1. Visit <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account Third-Party Access Settings</a>.
2. Select **AlNetto**.
3. Click **Remove Access** / **Delete connection**.

### Option 3: Manual Deletion Request

If you no longer have access to the device or app, send an email to <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a> from the Google Account address associated with AlNetto requesting account and cloud data deletion.

Your request will be fulfilled within **30 days** of receipt pursuant to **Art. 12(3) GDPR**.

<div class="not-prose border-primary/30 bg-primary/10 text-main mt-8 rounded-xl border p-4 text-sm leading-relaxed">
    <strong>Guest Mode &amp; Local SQLite Data:</strong> If you use AlNetto in Guest Mode without Google Sign-In, all data stays exclusively on your device inside Android's private sandbox (with <code>allowBackup="false"</code>). Export an unencrypted manual backup (<strong>JSON, CSV, or Excel <code>.xlsx</code></strong>) first if you wish to keep a copy, then delete records inside the app or uninstall AlNetto to erase all local data.
</div>
