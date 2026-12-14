---
title: 'AlNetto - Informativa sulla Privacy'
description: 'Informativa sulla Privacy, conformità GDPR, architettura local-first e Google API Services User Data Policy per AlNetto.'
---

<p class="text-sm text-muted">Ultimo aggiornamento: 13 Dicembre 2026</p>

La presente Informativa sulla Privacy descrive come vengono gestiti i dati personali e i dati utente dall’applicazione Android **AlNetto** ("l’App"), sviluppata da **Tommaso Scalici** ("Titolare del Trattamento").

AlNetto è progettata secondo un’architettura **local-first e privacy-by-design**: tutti i dati finanziari sono inseriti manualmente e restano sul dispositivo in Modalità Ospite per impostazione predefinita. Non vengono richieste credenziali di open-banking né utilizzati aggregatori finanziari di terze parti.

<hr class="my-8 border-surface" />

## 1. Titolare del Trattamento e Informazioni sull’App

- **Nome Applicazione:** AlNetto
- **Home Page Applicazione:** <a href="https://tommasoscalici.dev/it/apps/alnetto/">https://tommasoscalici.dev/it/apps/alnetto/</a>
- **Sviluppatore / Titolare:** Tommaso Scalici
- **Sito Web:** <a href="https://tommasoscalici.dev/it/" target="_blank" rel="noopener noreferrer">https://tommasoscalici.dev/it/</a>
- **Email Supporto e Privacy:** <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>

<hr class="my-8 border-surface" />

## 2. Archiviazione Local-First e Modalità Ospite (Default)

Per impostazione predefinita, AlNetto opera nativamente in **Modalità Ospite**:

- **Nessun account obbligatorio:** Puoi utilizzare tutte le funzionalità principali—monitoraggio spese fisse ricorrenti e budget mensile—senza effettuare l’accesso.
- **Database SQLite locale:** Tutti i record restano memorizzati localmente sul dispositivo tramite Drift (SQLite). Nessun dato finanziario lascia il dispositivo in Modalità Ospite.
- **Backup sotto il tuo controllo:** Backup ed export manuale restano sempre disponibili in formati aperti (JSON/CSV).

<hr class="my-8 border-surface" />

## 3. Google Sign-In Facoltativo e Sync Cloud UE

Per chi desidera la sincronizzazione multi-dispositivo, AlNetto offre l’accesso facoltativo tramite **Google SSO** (Firebase Authentication) e archiviazione protetta su **Google Cloud Firestore** nella regione **`europe-west1` (Unione Europea)**.

### Ambiti Google e Dati Trattati

Quando scegli esplicitamente di accedere con Google, l’App richiede gli ambiti base (`openid`, `profile`, `email`):

- Identificativo univoco Google (UID)
- Indirizzo email
- Nome visualizzato e URL dell’immagine profilo (usati solo per mostrare l’account attivo nelle impostazioni)

### Misure di Sicurezza

- **Crittografia in transito e a riposo:** Tutte le comunicazioni avvengono su HTTPS/TLS e i dati su Firestore sono cifrati a riposo con chiavi gestite da Google Cloud.
- **Isolamento per utente:** Le regole di sicurezza impediscono l’accesso a dati altrui (`request.auth.uid == userId`).

### Conformità Google API Services User Data Policy

> **L’uso e il trasferimento verso qualsiasi altra app da parte di AlNetto delle informazioni ricevute dalle API di Google rispettano la <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, inclusi i requisiti di utilizzo limitato (Limited Use).**

### Nessuna Commercializzazione, Profilazione o Addestramento AI

- Non vendiamo, affittiamo né cediamo **mai** dati utente Google o dati finanziari a terze parti o broker di dati.
- Non utilizziamo i dati per pubblicità mirata o profilazione commerciale.
- Non utilizziamo i dati per addestrare modelli di intelligenza artificiale generalizzati.

<hr class="my-8 border-surface" />

## 4. Servizi Cloud e Telemetria Opt-In

- **Firebase App Check (attivo di default):** Utilizzato esclusivamente per verificare l’integrità dell’app e proteggere i servizi backend da abusi. Non elabora dati finanziari né identificativi pubblicitari.
- **Firebase Crashlytics (solo opt-in):** I report di stabilità e crash restano **disattivati per impostazione predefinita** e sono attivati solo previo tuo consenso esplicito GDPR nell’App.
- **Firebase Analytics (solo opt-in, senza `AD_ID`):** Le statistiche anonime di utilizzo restano **disattivate per impostazione predefinita** e strettamente opt-in. Il permesso Advertising ID Android (`AD_ID`) è rimosso in modo permanente.
- **Funzioni AI assistive (se attivate):** Eventuali funzioni opzionali basate su Firebase AI / Gemini Enterprise Agent Platform elaborano le richieste in modo effimero su TLS, senza conservazione persistente e senza addestramento di modelli.

<hr class="my-8 border-surface" />

## 5. Basi Giuridiche (Art. 6 GDPR)

- **Esecuzione del servizio (Art. 6(1)(b)):** Funzionalità principali di budgeting e sincronizzazione cloud facoltativa richiesta dall’utente.
- **Consenso (Art. 6(1)(a)):** Telemetria facoltativa (Crashlytics e Analytics anonimi) ed eventuali funzioni AI opzionali.
- **Legittimo interesse (Art. 6(1)(f)):** Tutela dell’integrità e sicurezza dell’app tramite Firebase App Check.

<hr class="my-8 border-surface" />

## 6. Conservazione e Cancellazione dei Dati

- **Dati cloud:** Conservati in `europe-west1` solo finché l’account rimane attivo.
- **Cancellazione in-app:** Puoi eliminare definitivamente l’account e tutti i record cloud sincronizzati direttamente dalle impostazioni dell’App.
- **Guida completa:** Consulta la pagina <a href="/it/apps/alnetto/data-deletion/">Cancellazione Dati</a>.
- **Revoca accesso Google:** Gestisci le autorizzazioni in qualsiasi momento su <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Permessi Account Google</a>.

<hr class="my-8 border-surface" />

## 7. I Tuoi Diritti (GDPR)

Ai sensi del Regolamento (UE) 2016/679 (GDPR), hai diritto di accesso, rettifica, cancellazione, limitazione, opposizione, portabilità, revoca del consenso in qualsiasi momento e reclamo all’autorità di controllo competente (es. _Garante per la protezione dei dati personali_).

Per esercitare i tuoi diritti scrivi a <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>.

<hr class="my-8 border-surface" />

## 8. Modifiche alla Presente Informativa

Questa informativa potrà essere aggiornata con l’evoluzione di AlNetto. Eventuali modifiche saranno pubblicate in questa pagina con la data aggiornata. Per licenza e condizioni d’uso consulta i <a href="/it/apps/alnetto/terms-of-service/">Termini di Servizio</a>.
