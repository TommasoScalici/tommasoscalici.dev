import type { AppShowcaseData } from './app-showcase';

export const ALNETTO_CONFIG = {
    playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
    repoUrl: 'https://github.com/TommasoScalici/alnetto',
    supportEmail: 'contact@tommasoscalici.dev',
    developerName: 'Tommaso Scalici',
    googleUserPolicyUrl: 'https://developers.google.com/terms/api-services-user-data-policy',
} as const;

export const ALNETTO_APP: AppShowcaseData = {
    slug: 'alnetto',
    status: 'live',
    playStoreUrl: ALNETTO_CONFIG.playStoreUrl,
    repoUrl: ALNETTO_CONFIG.repoUrl,
    supportEmail: ALNETTO_CONFIG.supportEmail,
    developerName: ALNETTO_CONFIG.developerName,
    googleUserPolicyUrl: ALNETTO_CONFIG.googleUserPolicyUrl,
    seo: {
        title: {
            en: 'AlNetto — Privacy-First Fixed Expenses & Budget App',
            it: 'AlNetto — App Spese Fisse, Budget e "Al Netto per te"',
        },
        description: {
            en: 'Local-first Android budgeting app for Safe to Spend ("Al Netto"), Accrual vs Cashflow views, 12-month projections, and JSON/CSV/XLSX export—no open banking.',
            it: 'App Android local-first per spese fisse, budget e "Al Netto per te": viste Spalmato e Cassa Mese, proiezione 12 mesi ed export JSON/CSV/XLSX senza banca.',
        },
    },
    hero: {
        statusLabel: {
            en: 'v1.12.0 · Live on Google Play',
            it: 'v1.12.0 · Live su Google Play',
        },
        badges: [
            { icon: 'lucide:smartphone', label: 'Android', accent: 'primary' },
            { icon: 'lucide:layers', label: 'Material Design 3', accent: 'neutral' },
            { icon: 'lucide:database', label: 'Local-First', accent: 'primary' },
            { icon: 'lucide:shield-check', label: 'GDPR Opt-In', accent: 'neutral' },
        ],
        appNamePrefix: 'AlNetto',
        subtitle: {
            en: 'A privacy-first, local-first Android application to calculate your real Safe to Spend ("Al Netto per te") across 8 spending pillars, switch between Accrual and Monthly Cashflow views, and project 12-month cashflow—with zero open-banking credentials.',
            it: 'Un’applicazione Android privacy-first e local-first per calcolare il tuo vero "Al Netto per te" su 8 pilastri di spesa, alternare vista Spalmato (Competenza) e Cassa Mese (Liquidità) e proiettare i flussi a 12 mesi, senza credenziali bancarie.',
        },
        ctaPlayStore: {
            en: 'Get on Google Play',
            it: 'Disponibile su Google Play',
        },
        ctaGitHub: {
            en: 'View on GitHub',
            it: 'Codice su GitHub',
        },
        disclaimer: {
            en: 'Personal manual budgeting utility. No open-banking connections or financial aggregators; does not constitute financial, accounting, tax, or legal advice.',
            it: 'Strumento personale di budgeting manuale. Nessuna connessione bancaria o aggregatore finanziario; non costituisce consulenza finanziaria, contabile, fiscale o legale.',
        },
    },
    features: {
        sectionTitle: {
            en: 'Architecture & Capabilities',
            it: 'Architettura e Funzionalità',
        },
        sectionSubtitle: {
            en: 'Built for financial clarity, offline reliability, accessibility, and explicit user consent.',
            it: 'Progettata per chiarezza finanziaria, affidabilità offline, accessibilità e consenso esplicito.',
        },
        items: [
            {
                icon: 'lucide:wallet',
                title: {
                    en: 'Safe to Spend ("Al Netto") & Dual View',
                    it: '"Al Netto per te" e Doppia Vista',
                },
                description: {
                    en: 'Know your real Safe to Spend across 8 spending pillars and switch anytime between Accrual / Spread (Spalmato / Competenza) and Monthly Cashflow (Cassa Mese / Liquidità) views.',
                    it: 'Calcola il tuo "Al Netto per te" su 8 pilastri di spesa e alterna in un istante tra vista Spalmato (Competenza) e Cassa Mese (Liquidità).',
                },
            },
            {
                icon: 'lucide:trending-up',
                title: {
                    en: '12-Month Cashflow, Bills & Home Widget',
                    it: 'Flussi a 12 Mesi, Bollette e Widget Home',
                },
                description: {
                    en: 'Inspect 12-month cashflow projections with seasonal peaks highlighted, track variable utility bills, set local on-device reminders, and glance at your budget via the Jetpack Glance Home Screen widget.',
                    it: 'Proietta i flussi di cassa a 12 mesi evidenziando i picchi stagionali, gestisci bollette variabili, imposta promemoria locali e consulta il budget dal Widget Schermata Home (Jetpack Glance).',
                },
            },
            {
                icon: 'lucide:hard-drive',
                title: {
                    en: 'Local-First, Guest Mode & Open Export',
                    it: 'Local-First, Modalità Ospite ed Export Aperto',
                },
                description: {
                    en: '100% usable without an account. Drift (SQLite) stays in Android’s private sandbox (with allowBackup="false" disabling Auto Backup and device transfer). Manual unencrypted export and import support JSON, CSV, and native Excel (.xlsx).',
                    it: 'Utilizzabile al 100% senza account. Drift (SQLite) risiede nella sandbox privata Android (con allowBackup="false" su Auto Backup e device transfer). Backup, export e import manuali non cifrati supportano JSON, CSV ed Excel nativo (.xlsx).',
                },
            },
            {
                icon: 'lucide:calculator',
                title: {
                    en: 'Exact Integer-Cent Math & Material 3',
                    it: 'Calcoli in Centesimi, Material 3 & Open Source',
                },
                description: {
                    en: 'Monetary amounts are stored strictly as integer minor units (cents)—never floating-point doubles—with tested half-up rounding, ISO 4217 currencies, M3 tonal surfaces (offline Plus Jakarta Sans), and a GNU GPL v3.0 modular Dart workspace.',
                    it: 'Gli importi sono rappresentati esclusivamente come interi in centesimi (mai floating-point double) con arrotondamento half-up testato, valute ISO 4217, Material Design 3 con Plus Jakarta Sans offline e workspace Dart modulare GNU GPL v3.0.',
                },
            },
            {
                icon: 'lucide:cloud',
                title: {
                    en: 'AlNetto PRO: EU Cloud Sync & AI (Early Access)',
                    it: 'AlNetto PRO: Sync Cloud UE & AI (Early Access)',
                },
                description: {
                    en: 'Multi-device Cloud Firestore sync (europe-west1) and assistive Firebase AI / Gemini API features (with deterministic on-device PII sanitization) belong to AlNetto PRO—coming soon via a free Early Access waitlist with no active billing in v1.12.0.',
                    it: 'La sincronizzazione su Cloud Firestore (europe-west1) e le funzioni AI assistive (Firebase AI / Gemini API con sanitizzazione deterministica on-device delle PII) fanno parte di AlNetto PRO: in arrivo tramite lista d’attesa gratuita, senza pagamenti attivi nella v1.12.0.',
                },
            },
            {
                icon: 'lucide:shield-check',
                title: {
                    en: 'Zero Ad Tracking & Opt-In Telemetry',
                    it: 'Zero Ad Tracking e Telemetria Opt-In',
                },
                description: {
                    en: 'Firebase App Check verifies app integrity. A first-launch GDPR consent screen keeps Crashlytics and anonymous Analytics (AD_ID stripped; Analytics requires Crashlytics) disabled by default and revocable anytime in Settings → Privacy.',
                    it: 'Firebase App Check tutela l’integrità dell’app. Al primo avvio (anche in Modalità Ospite) Crashlytics e Analytics anonimi (senza AD_ID; Analytics richiede Crashlytics) sono disattivati di default e revocabili in Impostazioni → Privacy.',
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
            en: 'AlNetto works completely offline in Guest Mode with local SQLite persistence inside Android’s private sandbox. No account is required, and zero financial data leaves your device.',
            it: 'AlNetto funziona completamente offline in Modalità Ospite con persistenza locale SQLite nella sandbox privata Android. Non è richiesto alcun account e nessun dato finanziario lascia il dispositivo.',
        },
        p2Label: {
            en: 'AlNetto PRO Waitlist & Future EU Cloud Sync:',
            it: 'Lista d’Attesa AlNetto PRO e Futuro Sync Cloud UE:',
        },
        p2Part1: {
            en: 'In v1.12.0, if you choose to sign in with Google to join the free AlNetto PRO Early Access waitlist (or use future EU cloud sync), the App accesses basic profile scopes (',
            it: 'Nella v1.12.0, se scegli di accedere con Google per iscriverti alla lista d’attesa gratuita di AlNetto PRO (o per il futuro sync cloud UE), l’App richiede gli ambiti base del profilo (',
        },
        p2Part2: {
            en: ') via Firebase Authentication to manage your pro_waitlist/{uid} entry and future users/{uid} sync in Google Cloud Firestore (europe-west1, EU).',
            it: ') tramite Firebase Authentication per gestire l’iscrizione in pro_waitlist/{uid} e la futura sincronizzazione users/{uid} su Google Cloud Firestore (europe-west1, UE).',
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
    accessibility: {
        title: {
            en: 'Accessibility Commitment',
            it: 'Impegno per l’Accessibilità',
        },
        subtitle: {
            en: 'Designed for inclusive everyday financial clarity (WCAG 2.1 Level AA target)',
            it: 'Progettata per un’accessibilità inclusiva (target WCAG 2.1 Livello AA)',
        },
        items: [
            {
                label: { en: 'Standard Target', it: 'Standard di Riferimento' },
                text: {
                    en: 'Built against WCAG 2.1 Level AA contrast, touch-target, and semantic hierarchy guidelines.',
                    it: 'Sviluppata seguendo le linee guida WCAG 2.1 Livello AA per contrasto, aree tattili e gerarchia semantica.',
                },
            },
            {
                label: { en: '200% Text Scaling', it: 'Ingrandimento Testo al 200%' },
                text: {
                    en: 'Responsive Material 3 layouts support up to 200% system font scaling without clipping or overlap.',
                    it: 'Layout Material 3 adattivi che supportano l’ingrandimento del testo di sistema fino al 200% senza tagli o sovrapposizioni.',
                },
            },
            {
                label: {
                    en: 'TalkBack & Multimodal Cues',
                    it: 'TalkBack e Indicatori Multimodali',
                },
                text: {
                    en: 'Verified TalkBack screen reader labels and focus order, paired with icons, text, and badges so status never relies on color alone.',
                    it: 'Compatibilità TalkBack con etichette semantiche chiare e indicatori multimodali (icone, testo e badge, mai solo il colore).',
                },
            },
        ],
        feedbackPrefix: {
            en: 'Found an accessibility barrier in AlNetto? Report it directly at',
            it: 'Hai riscontrato una barriera di accessibilità in AlNetto? Segnalala direttamente a',
        },
    },
    legal: {
        sectionTitle: {
            en: 'Legal & Policy Documents',
            it: 'Documenti Legali e Normative',
        },
        sectionSubtitle: {
            en: 'Read the official privacy policy, terms of service, and data deletion guide for AlNetto (v1.12.0).',
            it: 'Consulta l’informativa sulla privacy, i termini di servizio e la guida alla cancellazione dati di AlNetto (v1.12.0).',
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
                    en: 'Sandbox SQLite storage (allowBackup="false"), JSON/CSV/XLSX exports, PRO waitlist (pro_waitlist/{uid}), opt-in telemetry, and GDPR rights.',
                    it: 'Storage SQLite in sandbox (allowBackup="false"), export JSON/CSV/XLSX, lista d’attesa PRO, telemetria opt-in e diritti GDPR.',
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
                    en: 'GPL v3.0 license, AlNetto PRO Early Access terms, trademark rights, and EU/Italian consumer safeguards.',
                    it: 'Licenza GPL v3.0, condizioni AlNetto PRO Early Access, diritti sul marchio e tutele dei consumatori UE/Italia.',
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
                    en: 'In-app account deletion (with re-auth), leaving only the PRO waitlist, wiping local data/reminders/widget, and 30-day email SLA.',
                    it: 'Eliminazione account in-app (con ri-autenticazione), uscita dalla sola lista PRO, pulizia locale/widget e SLA email a 30 giorni.',
                },
            },
        ],
    },
    faq: {
        sectionTitle: {
            en: 'Frequently Asked Questions',
            it: 'Domande Frequenti',
        },
        sectionSubtitle: {
            en: 'Key details on local-first storage, Safe to Spend views, exports, and AlNetto PRO.',
            it: 'Risposte rapide su architettura local-first, viste di budget, export e AlNetto PRO.',
        },
        items: [
            {
                question: {
                    en: 'Does AlNetto connect to bank accounts or Open Banking?',
                    it: 'AlNetto richiede il collegamento al conto bancario o credenziali Open Banking?',
                },
                answer: {
                    en: 'No. AlNetto is a 100% manual, local-first budgeting utility: it never asks for bank credentials, open-banking tokens, or financial aggregators.',
                    it: 'No. AlNetto è uno strumento di budgeting manuale e local-first al 100%: non richiede mai credenziali bancarie, token PSD2/Open Banking o aggregatori finanziari.',
                },
            },
            {
                question: {
                    en: 'What is the difference between Accrual ("Spalmato") and Monthly Cashflow ("Cassa Mese")?',
                    it: 'Qual è la differenza tra vista Spalmato (Competenza) e Cassa Mese (Liquidità)?',
                },
                answer: {
                    en: 'Accrual ("Spalmato") spreads annual or quarterly expenses across monthly quotas so you see your real recurring run-rate, while Monthly Cashflow ("Cassa Mese") shows exact outgoing cash for each month—helping you calculate your true Safe to Spend ("Al Netto per te") across 8 spending pillars.',
                    it: 'La vista Spalmato (Competenza) ripartisce le spese annuali o trimestrali in quote mensili per mostrare il costo reale ricorrente, mentre Cassa Mese (Liquidità) evidenzia l’uscita effettiva nel singolo mese per calcolare con precisione il tuo "Al Netto per te" sugli 8 pilastri di spesa.',
                },
            },
            {
                question: {
                    en: 'Where is my data stored and which export formats are supported?',
                    it: 'Dove vengono salvati i dati e quali formati di export sono supportati?',
                },
                answer: {
                    en: 'All records stay in a local Drift (SQLite) database inside Android’s private sandbox (protected by device-level encryption), with Android Auto Backup and device-to-device transfer disabled (allowBackup="false"). You can export unencrypted manual backups in JSON, CSV, or native Excel (.xlsx).',
                    it: 'I dati restano in un database Drift (SQLite) nella sandbox privata Android (protetta dalla cifratura di sistema del dispositivo), con Android Auto Backup e trasferimento tra dispositivi disattivati (allowBackup="false"). Puoi esportare backup manuali non cifrati in JSON, CSV o Excel nativo (.xlsx).',
                },
            },
            {
                question: {
                    en: 'Are EU Cloud Sync and AI features already active in v1.12.0?',
                    it: 'Sincronizzazione Cloud UE e funzioni AI sono già attive nella v1.12.0?',
                },
                answer: {
                    en: 'In v1.12.0, multi-device EU cloud sync and on-device-sanitized assistive AI belong to the upcoming AlNetto PRO plan. You can join or leave the free Early Access waitlist (pro_waitlist in europe-west1) directly in the app with no active payments or Google Play Billing.',
                    it: 'Nella v1.12.0 la sincronizzazione cloud UE e le funzioni AI assistive (con sanitizzazione PII on-device) fanno parte del futuro piano AlNetto PRO. Puoi iscriverti o uscire gratuitamente dalla lista d’attesa Early Access (pro_waitlist in europe-west1) direttamente dall’app, senza pagamenti attivi.',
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
