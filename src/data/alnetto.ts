import type { AppShowcaseData } from './app-showcase';

export const ALNETTO_CONFIG = {
    supportEmail: 'contact@tommasoscalici.dev',
    developerName: 'Tommaso Scalici',
    googleUserPolicyUrl: 'https://developers.google.com/terms/api-services-user-data-policy',
} as const;

export const ALNETTO_APP: AppShowcaseData = {
    slug: 'alnetto',
    status: 'coming-soon',
    supportEmail: ALNETTO_CONFIG.supportEmail,
    developerName: ALNETTO_CONFIG.developerName,
    googleUserPolicyUrl: ALNETTO_CONFIG.googleUserPolicyUrl,
    seo: {
        title: {
            en: 'AlNetto - Privacy-First Fixed Expenses & Monthly Budget App',
            it: 'AlNetto - App Spese Fisse e Budget Mensile Privacy-First',
        },
        description: {
            en: 'AlNetto is a local-first, privacy-first Android app for tracking recurring fixed expenses against a monthly budget. Guest Mode by default with SQLite persistence and optional EU cloud sync.',
            it: 'AlNetto è un’app Android local-first e privacy-first per monitorare spese fisse ricorrenti e budget mensile. Modalità Ospite di default su SQLite locale e sync cloud UE facoltativo.',
        },
    },
    hero: {
        statusLabel: {
            en: 'Coming Soon',
            it: 'In Arrivo',
        },
        badges: [
            { icon: 'lucide:smartphone', label: 'Android', accent: 'primary' },
            { icon: 'lucide:layers', label: 'Material Design 3', accent: 'neutral' },
            { icon: 'lucide:database', label: 'Local-First', accent: 'primary' },
            { icon: 'lucide:shield-check', label: 'GDPR Opt-In', accent: 'neutral' },
        ],
        appNamePrefix: 'AlNetto',
        subtitle: {
            en: 'A privacy-first, local-first Android application to track recurring fixed expenses—subscriptions, utility bills, rent, and installments—against your monthly budget limit without open-banking credentials.',
            it: 'Un’applicazione Android privacy-first e local-first per tenere sotto controllo le spese fisse ricorrenti (abbonamenti, bollette, affitto e rate) rispetto al tuo budget mensile, senza credenziali bancarie.',
        },
        ctaComingSoon: {
            en: 'Internal Testing — Coming Soon on Google Play',
            it: 'Testing Interno — Presto su Google Play',
        },
        disclaimer: {
            en: 'Personal manual budgeting utility. No open-banking connections or financial aggregators; does not constitute financial, accounting, or tax advice.',
            it: 'Strumento personale di budgeting manuale. Nessuna connessione bancaria o aggregatore finanziario; non costituisce consulenza finanziaria, contabile o fiscale.',
        },
    },
    features: {
        sectionTitle: {
            en: 'Architecture & Capabilities',
            it: 'Architettura e Funzionalità',
        },
        sectionSubtitle: {
            en: 'Built for financial accuracy, offline reliability, and explicit user consent.',
            it: 'Progettata per accuratezza finanziaria, affidabilità offline e consenso esplicito.',
        },
        items: [
            {
                icon: 'lucide:hard-drive',
                title: {
                    en: 'Local-First & Guest Mode',
                    it: 'Local-First e Modalità Ospite',
                },
                description: {
                    en: 'Fully usable without an account. All records stay in an on-device Drift SQLite database, with manual backup and export always available in open JSON and CSV formats.',
                    it: 'Utilizzabile al 100% senza account. Tutti i dati restano sul dispositivo in un database SQLite Drift, con backup ed export manuale sempre disponibili in formato aperto JSON e CSV.',
                },
            },
            {
                icon: 'lucide:calendar-clock',
                title: {
                    en: 'Fixed Expenses & Monthly Budget',
                    it: 'Spese Fisse e Budget Mensile',
                },
                description: {
                    en: 'Track recurring commitments such as rent, utility bills, subscriptions, and installments against a clear monthly spending limit with manual entry.',
                    it: 'Monitora impegni ricorrenti come affitto, bollette, abbonamenti e rate rispetto a un limite di spesa mensile chiaro, con inserimento esclusivamente manuale.',
                },
            },
            {
                icon: 'lucide:calculator',
                title: {
                    en: 'Exact Integer-Cent Math',
                    it: 'Calcoli Esatti in Centesimi',
                },
                description: {
                    en: 'Monetary amounts are stored strictly as integer minor units (cents) via dedicated value objects—never floating-point doubles—with tested half-up rounding and ISO 4217 currencies.',
                    it: 'Gli importi monetari sono rappresentati esclusivamente come interi in centesimi tramite value object dedicati, mai floating-point double, con arrotondamento half-up testato e valute ISO 4217.',
                },
            },
            {
                icon: 'lucide:cloud',
                title: {
                    en: 'Optional EU Cloud Sync',
                    it: 'Sync Cloud UE Facoltativo',
                },
                description: {
                    en: 'Sign in with Google only if you want cross-device sync. Cloud data is stored exclusively in Google Cloud Firestore in the europe-west1 (EU) region with strict per-user isolation.',
                    it: 'Accedi con Google solo se desideri la sincronizzazione multi-dispositivo. I dati cloud risiedono esclusivamente su Google Cloud Firestore in regione europe-west1 (UE) con isolamento per singolo utente.',
                },
            },
            {
                icon: 'lucide:shield-check',
                title: {
                    en: 'Zero Ad Tracking & Opt-In Telemetry',
                    it: 'Zero Ad Tracking & Telemetria Opt-In',
                },
                description: {
                    en: 'Firebase App Check runs for app integrity. Crashlytics and anonymous Analytics (with AD_ID permanently stripped) remain disabled by default and strictly opt-in under GDPR.',
                    it: 'Firebase App Check tutela l’integrità dell’app. Crashlytics e Analytics anonimi (con AD_ID rimosso in modo permanente) restano disattivati di default e attivabili solo con opt-in GDPR.',
                },
            },
            {
                icon: 'lucide:code-2',
                title: {
                    en: 'Material Design 3 & Open Source',
                    it: 'Material Design 3 e Open Source',
                },
                description: {
                    en: 'Faithful M3 tonal surfaces with locally bundled Plus Jakarta Sans typography. Modular Dart workspace architecture licensed under GNU GPL v3.0.',
                    it: 'Superfici tonali Material Design 3 con tipografia Plus Jakarta Sans integrata offline. Architettura modulare Dart workspace rilasciata sotto licenza GNU GPL v3.0.',
                },
            },
        ],
    },
    oauth: {
        title: {
            en: 'Why the App Uses Optional Google Sign-In',
            it: 'Perché l’App utilizza Google Sign-In Facoltativo',
        },
        subtitle: {
            en: 'Transparency & Google API Services User Data Policy Compliance',
            it: 'Trasparenza e conformità alla Google API Services User Data Policy',
        },
        p1Label: {
            en: 'Guest Mode by Default:',
            it: 'Modalità Ospite di Default:',
        },
        p1Text: {
            en: 'AlNetto works completely offline in Guest Mode with local SQLite persistence. No account is required, and zero financial data leaves your device.',
            it: 'AlNetto funziona completamente offline in Modalità Ospite con persistenza locale SQLite. Non è richiesto alcun account e nessun dato finanziario lascia il dispositivo.',
        },
        p2Label: {
            en: 'Optional EU Cloud Synchronization:',
            it: 'Sincronizzazione Cloud UE Facoltativa:',
        },
        p2Part1: {
            en: 'If you choose to sign in with Google, the app accesses basic profile scopes (',
            it: 'Se scegli di accedere con Google, l’app richiede esclusivamente gli ambiti base del profilo (',
        },
        p2Part2: {
            en: ') via Firebase Authentication to authenticate your session and synchronize your records in Google Cloud Firestore (europe-west1, EU).',
            it: ') tramite Firebase Authentication per autenticare la sessione e sincronizzare i tuoi record su Google Cloud Firestore (europe-west1, UE).',
        },
        p3Label: {
            en: 'Zero Commercialization & Limited Use:',
            it: 'Nessuna Commercializzazione e Utilizzo Limitato:',
        },
        p3Part1: {
            en: 'Google user data and financial entries are never sold, rented, shared with advertisers or data brokers, or used to train AI models. Practices strictly adhere to the ',
            it: 'I dati utente Google e le spese inserite non vengono mai venduti, affittati, condivisi con inserzionisti o broker di dati né usati per addestrare modelli AI. Le procedure sono conformi alla ',
        },
        policyLinkText: 'Google API Services User Data Policy',
    },
    legal: {
        sectionTitle: {
            en: 'Legal & Policy Documents',
            it: 'Documenti Legali e Normative',
        },
        sectionSubtitle: {
            en: 'Read the official privacy policy, terms of service, and data deletion guide for AlNetto.',
            it: 'Consulta l’informativa sulla privacy, i termini di servizio e la guida alla cancellazione dati di AlNetto.',
        },
        readDocument: {
            en: 'Read Document',
            it: 'Leggi Documento',
        },
        links: [
            {
                icon: 'lucide:shield',
                slug: 'privacy-policy',
                title: {
                    en: 'Privacy Policy',
                    it: 'Informativa sulla Privacy',
                },
                description: {
                    en: 'Local-first storage, EU Firestore sync, opt-in telemetry, and Google OAuth compliance.',
                    it: 'Archiviazione locale, sync Firestore UE, telemetria opt-in e conformità Google OAuth.',
                },
            },
            {
                icon: 'lucide:file-text',
                slug: 'terms-of-service',
                title: {
                    en: 'Terms of Service',
                    it: 'Termini di Servizio',
                },
                description: {
                    en: 'Conditions of use, GPL v3.0 software license, brand rights, and budgeting disclaimer.',
                    it: 'Condizioni d’uso, licenza software GPL v3.0, diritti sul marchio e disclaimer.',
                },
            },
            {
                icon: 'lucide:trash-2',
                slug: 'data-deletion',
                title: {
                    en: 'Data Deletion Instructions',
                    it: 'Cancellazione Dati',
                },
                description: {
                    en: 'How to permanently delete your account, cloud data, and local SQLite records.',
                    it: 'Come eliminare definitivamente account, dati cloud e archivio SQLite locale.',
                },
            },
        ],
    },
    contact: {
        developerLabel: {
            en: 'Developer & Data Controller:',
            it: 'Sviluppatore e Titolare del Trattamento:',
        },
        supportLabel: {
            en: 'For support and inquiries:',
            it: 'Per assistenza e informazioni:',
        },
    },
};
