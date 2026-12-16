---
title: 'AlNetto - Informativa sulla Privacy'
description: 'Informativa sulla Privacy, conformità GDPR, architettura local-first, lista d’attesa AlNetto PRO e Google API Services User Data Policy per AlNetto.'
---

<p class="text-sm text-muted">Ultimo aggiornamento: 16 Dicembre 2026</p>

La presente Informativa sulla Privacy descrive come vengono gestiti i dati personali e i dati utente dall’applicazione Android **AlNetto** ("l’App", v1.12.0), sviluppata da **Tommaso Scalici** ("Titolare del Trattamento").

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

- **Nessun account obbligatorio:** Puoi utilizzare tutte le funzionalità principali—monitoraggio spese fisse ricorrenti, bollette variabili, calcolo "Al Netto per te", proiezione flussi di cassa a 12 mesi, promemoria locali e Widget Schermata Home—senza effettuare l’accesso.
- **Database SQLite nella sandbox privata Android:** Tutti i record restano memorizzati localmente sul dispositivo tramite Drift (SQLite) all’interno della **sandbox privata Android** dell’app (protetta dalla cifratura di sistema del dispositivo). **Android Auto Backup e il trasferimento device-to-device sono disattivati (`allowBackup="false"`)** per evitare caricamenti automatici del database su Google Drive. Nessun dato finanziario lascia il dispositivo in Modalità Ospite.
- **Backup ed export manuali sotto il tuo controllo:** Backup, export e import manuali sono sempre disponibili in formati aperti (**JSON, CSV ed Excel nativo `.xlsx`**). I file esportati manualmente **non sono cifrati** e restano sotto il controllo esclusivo dell’utente.

<hr class="my-8 border-surface" />

## 3. Google Sign-In Facoltativo, Sync Cloud UE e Lista d’Attesa PRO

Nella **v1.12.0** di AlNetto, la sincronizzazione cloud multi-dispositivo e le funzioni AI assistive fanno parte del piano **AlNetto PRO**, attualmente in **Early Access / In arrivo** tramite **lista d’attesa gratuita**, senza pagamenti attivi né Google Play Billing.

Per chi sceglie l’accesso facoltativo tramite **Google SSO** (Firebase Authentication), i dati cloud risiedono su **Google Cloud Firestore** nella regione **`europe-west1` (Unione Europea)**.

### Ambiti Google e Dati Trattati

Quando scegli esplicitamente di accedere con Google, l’App richiede gli ambiti base (`openid`, `profile`, `email`):

- Identificativo univoco Google (UID)
- Indirizzo email
- Nome visualizzato e URL dell’immagine profilo (usati solo per mostrare l’account attivo nelle impostazioni)

### Lista d’Attesa AlNetto PRO (Early Access)

Se scegli di iscriverti alla lista d’attesa gratuita **AlNetto PRO** dall’interno dell’App, i seguenti campi vengono salvati nella collection Firestore **`pro_waitlist/{uid}`** (`europe-west1`):

- **Campi salvati:** `uid`, `email`, `display_name`, `sources`, `last_source`, `locale`, `app_version`, `created_at`, `updated_at`.
- **Finalità:** Inviarti una notifica al lancio di AlNetto PRO e analizzare l’interesse verso le funzionalità PRO in arrivo.
- **Base giuridica:** Consenso (**Art. 6(1)(a) GDPR**).
- **Revoca immediata:** Puoi revocare il consenso ed eliminare l’iscrizione in qualsiasi momento direttamente nell’App dal pannello **AlNetto PRO** (**"Annulla iscrizione alla lista d’attesa"**), oppure automaticamente tramite cancellazione account.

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

Al primo avvio (anche in **Modalità Ospite**), AlNetto mostra la **schermata di consenso GDPR** con **entrambe le checkbox disattivate di default**:

- **Firebase App Check (attivo di default):** Utilizzato esclusivamente per verificare l’integrità dell’app e proteggere i servizi backend da abusi. Non elabora dati finanziari né identificativi pubblicitari.
- **Firebase Crashlytics (solo opt-in):** I report di stabilità e crash restano **disattivati per impostazione predefinita** e sono attivati solo previo consenso esplicito. Crashlytics è attivabile anche singolarmente.
- **Firebase Analytics (solo opt-in, senza `AD_ID`):** Le statistiche anonime di utilizzo restano **disattivate per impostazione predefinita** e strettamente opt-in. L’attivazione di Firebase Analytics richiede l’attivazione di **Firebase Crashlytics** (vincolo `Analytics => Crashlytics`). Il permesso Advertising ID Android (`AD_ID`) è rimosso in modo permanente.
- **Gestione e revoca:** Entrambi i consensi sono modificabili o revocabili in ogni momento in **Impostazioni → Privacy**.
- **Funzioni AI assistive (in arrivo con AlNetto PRO):** Eventuali funzioni opzionali basate su **Firebase AI / Gemini API** (`europe-west1`) elaborano le richieste in modo effimero su TLS, senza conservazione persistente e senza addestramento di modelli. Prima di qualsiasi invio viene eseguita una **sanitizzazione deterministica on-device** per rimuovere possibili PII (IBAN, numeri di carta, email, Codice Fiscale, Partita IVA e numeri di telefono).

<hr class="my-8 border-surface" />

## 5. Basi Giuridiche (Art. 6 GDPR)

- **Esecuzione del servizio (Art. 6(1)(b)):** Funzionalità principali di budgeting e sincronizzazione cloud facoltativa richiesta dall’utente.
- **Consenso (Art. 6(1)(a)):** Iscrizione alla lista d’attesa **AlNetto PRO** (`pro_waitlist/{uid}`), telemetria facoltativa (Crashlytics e Analytics anonimi) ed eventuali funzioni AI opzionali in arrivo.
- **Legittimo interesse (Art. 6(1)(f)):** Tutela dell’integrità e sicurezza dell’app tramite Firebase App Check.

<hr class="my-8 border-surface" />

## 6. Conservazione e Cancellazione dei Dati

- **Dati cloud:** Conservati in `europe-west1` solo finché l’account o l’iscrizione alla lista d’attesa PRO restano attivi.
- **Cancellazione in-app e uscita dalla lista d’attesa:** Puoi rimuovere `pro_waitlist/{uid}` immediatamente dal pannello **AlNetto PRO** (**"Annulla iscrizione alla lista d’attesa"**) senza eliminare l’account, oppure eliminare definitivamente account, `users/{uid}`, `pro_waitlist/{uid}` e dati locali da **Impostazioni → Account → Elimina Account**.
- **Guida completa:** Consulta la pagina <a href="/it/apps/alnetto/data-deletion/">Cancellazione Dati</a>.
- **Revoca accesso Google:** Gestisci le autorizzazioni in qualsiasi momento su <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Permessi Account Google</a>.

<hr class="my-8 border-surface" />

## 7. I Tuoi Diritti (GDPR)

Ai sensi del Regolamento (UE) 2016/679 (GDPR), hai diritto di accesso, rettifica, cancellazione, limitazione, opposizione, portabilità, revoca del consenso in qualsiasi momento e reclamo all’autorità di controllo competente (es. _Garante per la protezione dei dati personali_).

Per esercitare i tuoi diritti scrivi a <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>.

<hr class="my-8 border-surface" />

## 8. Modifiche alla Presente Informativa

Questa informativa potrà essere aggiornata con l’evoluzione di AlNetto. Eventuali modifiche saranno pubblicate in questa pagina con la data aggiornata. Per licenza e condizioni d’uso consulta i <a href="/it/apps/alnetto/terms-of-service/">Termini di Servizio</a>.
