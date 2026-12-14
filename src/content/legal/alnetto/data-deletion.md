---
title: 'AlNetto - Data Deletion Instructions'
description: 'Step-by-step instructions to permanently delete your AlNetto account, EU cloud records, and local SQLite data.'
---

If you want to permanently delete your **AlNetto** account and all associated data, follow the instructions below:

### Option 1: In-App Account Deletion (Recommended)

1. Open **AlNetto** on your Android device.
2. Go to **Settings → Account**.
3. Select **Delete Account** and confirm.

Upon confirmation:

- Your authenticated Google session is terminated.
- Your user profile and all synchronized expense/budget records stored in **Google Cloud Firestore (`europe-west1`)** are permanently erased.
- This operation is irreversible.

### Option 2: Revoke Google Account Access

1. Visit <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account Third-Party Access Settings</a>.
2. Select **AlNetto**.
3. Click **Remove Access** / **Delete connection**.

### Option 3: Manual Deletion Request

If you no longer have access to the device or app, send an email to <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a> from the Google Account address associated with AlNetto requesting account and cloud data deletion.

<div class="not-prose border-primary/30 bg-primary/10 text-main mt-8 rounded-xl border p-4 text-sm leading-relaxed">
    <strong>Guest Mode &amp; Local SQLite Data:</strong> If you use AlNetto in Guest Mode without Google Sign-In, all data stays exclusively on your device. Export a manual backup (JSON/CSV) first if you wish to keep a copy, then delete records inside the app or uninstall AlNetto to erase all local data.
</div>
