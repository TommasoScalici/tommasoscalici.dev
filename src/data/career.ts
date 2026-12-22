import { brandIdentity } from './brand';
import type { LocalizedText } from './profile';

export interface CareerBullet {
    readonly id: string;
    readonly domain: 'ai' | 'architecture' | 'product' | 'platform';
    readonly text: LocalizedText;
    readonly tags: readonly string[];
}

export interface DetailedExperience {
    readonly id: string;
    readonly role: LocalizedText;
    readonly company: string;
    readonly location: LocalizedText;
    readonly startDate: string; // YYYY-MM
    readonly endDate: string; // YYYY-MM or 'Present'
    readonly summary: LocalizedText;
    readonly highlights: readonly CareerBullet[];
    readonly stack: readonly string[];
}

export interface EducationEntry {
    readonly id: string;
    readonly degree: LocalizedText;
    readonly institution: LocalizedText;
    readonly period: string;
    readonly grade: string;
    readonly focus: LocalizedText;
}

export interface SecondaryCredential {
    readonly id: string;
    readonly title: string;
    readonly issuer: string;
    readonly issuedDate: string; // YYYY-MM
}

export interface SkillGroup {
    readonly id: string;
    readonly label: LocalizedText;
    readonly items: readonly string[];
}

export interface SelectedProductMetric {
    readonly value: string;
    readonly label: LocalizedText;
}

export interface SelectedProductEntry {
    readonly id: string;
    readonly name: string;
    readonly tagline: LocalizedText;
    readonly platform: string;
    readonly status: 'live' | 'private-beta' | 'open-source';
    readonly version: string;
    readonly summary: LocalizedText;
    readonly metrics?: readonly SelectedProductMetric[];
    readonly stack: readonly string[];
    readonly repoUrl?: string;
    readonly liveUrl?: string;
    readonly caseStudySlug: string;
}

export interface PrivateContactConfig {
    readonly phone: string;
    readonly email: string;
    readonly locationLine: string;
    readonly workAuthorization: string;
}

export interface CvProfileMeta {
    readonly targetRole: LocalizedText;
    readonly locationLine: LocalizedText;
    readonly summary: LocalizedText;
}

export const cvProfileMeta: CvProfileMeta = {
    targetRole: {
        en: brandIdentity.primaryRole,
        it: brandIdentity.primaryRole,
    },
    locationLine: {
        en: 'Palermo, Italy (Open to Full-Remote EU)',
        it: 'Palermo, Italia (Disponibile Full-Remote UE)',
    },
    summary: {
        en: 'Senior Full-Stack & Cloud AI Engineer with 10+ years of software engineering foundations across enterprise .NET/Azure systems, modern TypeScript/React web architectures, and cross-platform Flutter products. Proven track record bridging enterprise reliability with 0-to-1 product ownership—shipping production LLM/OCR pipelines, microservices, and privacy-first mobile apps. Microsoft Certified Azure AI Engineer & Azure Developer.',
        it: 'Senior Full-Stack & Cloud AI Engineer con oltre 10 anni di basi ingegneristiche tra sistemi enterprise .NET/Azure, architetture web moderne TypeScript/React e prodotti mobile cross-platform in Flutter. Esperienza consolidata nel coniugare affidabilità enterprise e ownership di prodotto 0-to-1—portando in produzione pipeline LLM/OCR, microservizi e app mobile privacy-first. Microsoft Certified Azure AI Engineer & Azure Developer.',
    },
};

export const detailedExperiences: readonly DetailedExperience[] = [
    {
        id: 'bc-soft',
        role: {
            en: 'Full-Stack & Cloud AI Software Engineer',
            it: 'Full-Stack & Cloud AI Software Engineer',
        },
        company: 'BC Soft S.r.l.',
        location: {
            en: 'Full Remote (Italy)',
            it: 'Full Remote (Italia)',
        },
        startDate: '2021-01',
        endDate: 'Present',
        summary: {
            en: 'Designing and delivering enterprise cloud microservices, AI/NLP document intelligence workflows, proprietary TravelTech SaaS products, and TypeScript micro-frontend platforms.',
            it: 'Progettazione e sviluppo di microservizi cloud enterprise, workflow AI/NLP di document intelligence, prodotti SaaS TravelTech proprietari e piattaforme micro-frontend in TypeScript.',
        },
        highlights: [
            {
                id: 'bc-ai-doc-intelligence',
                domain: 'ai',
                text: {
                    en: 'AI Document Intelligence Platform (NDA — Global Energy Enterprise): Engineered frontend workflows (React, TypeScript) and backend APIs (.NET Core 6) within an Azure microservices architecture combining pre-built AI services and domain-adapted NLP models for automated document summarization, cross-document comparison, semantic extraction, and tagging with Human-in-the-Loop review.',
                    it: 'Piattaforma AI Document Intelligence (NDA — Enterprise Energetica Globale): Sviluppo di workflow frontend (React, TypeScript) e API backend (.NET Core 6) in architettura a microservizi su Azure, combinando servizi AI pre-built e modelli NLP adattati al dominio per sintesi automatica, confronto incrociato, estrazione semantica e tagging documentale con revisione Human-in-the-Loop.',
                },
                tags: ['.NET Core 6', 'React', 'TypeScript', 'Azure', 'NLP', 'Human-in-the-Loop'],
            },
            {
                id: 'bc-traveltech-saas',
                domain: 'product',
                text: {
                    en: 'Proprietary TravelTech SaaS Platforms: Contributed to the end-to-end architecture and feature delivery of internal hospitality web applications (zero-install guest stay experience) and multi-property room inventory-sharing systems, driving the shift from custom consulting to scalable product engineering.',
                    it: 'Piattaforme SaaS TravelTech Proprietarie: Contributo all’architettura end-to-end e al rilascio di funzionalità per web app hospitality interne (esperienza soggiorno zero-install) e sistemi multi-struttura di condivisione inventario camere, guidando la transizione verso l’ingegneria di prodotto scalabile.',
                },
                tags: ['TypeScript', 'React', 'Cloud Architecture', 'SaaS Product'],
            },
            {
                id: 'bc-microfrontends',
                domain: 'architecture',
                text: {
                    en: 'Enterprise Micro-Frontends & Monorepos (NDA): Architected component-based React/TypeScript micro-frontends and standardized pnpm monorepo tooling, linting, and CI/CD pipelines for Tier-1 Italian energy and rail infrastructure operators.',
                    it: 'Micro-Frontend Enterprise & Monorepo (NDA): Progettazione di micro-frontend React/TypeScript a componenti e standardizzazione di monorepo pnpm, linting e pipeline CI/CD per operatori Tier-1 italiani nei settori energia e infrastrutture ferroviarie.',
                },
                tags: ['React', 'TypeScript', 'pnpm Monorepo', 'Micro-Frontends', 'CI/CD'],
            },
            {
                id: 'bc-analytical-reporting',
                domain: 'platform',
                text: {
                    en: 'Automated Analytical Reporting: Built an automated PDF reporting engine generating chart-rich analytical exports from large-scale customer and employee survey aggregations (Qualtrics extension).',
                    it: 'Reporting Analitico Automatizzato: Sviluppo di un motore di esportazione PDF automatizzato per la generazione di report analitici ricchi di grafici da aggregazioni di survey su larga scala (estensione Qualtrics).',
                },
                tags: ['TypeScript', 'PDF Generation', 'Data Visualization', 'Qualtrics'],
            },
            {
                id: 'bc-mobile-edtech',
                domain: 'product',
                text: {
                    en: 'Cross-Platform Mobile & Decentralized Backend: Delivered cross-platform mobile applications (React Native / Flutter) and backend certification logic for a blockchain-based EdTech platform.',
                    it: 'Mobile Cross-Platform & Backend Decentralizzato: Sviluppo di applicazioni mobile cross-platform (React Native / Flutter) e logica backend di certificazione per una piattaforma EdTech basata su blockchain.',
                },
                tags: ['Flutter', 'React Native', 'Backend APIs', 'EdTech'],
            },
        ],
        stack: [
            '.NET Core 6',
            'C#',
            'React',
            'TypeScript',
            'Azure',
            'Flutter',
            'pnpm',
            'Microservices',
        ],
    },
    {
        id: 'sogest',
        role: {
            en: 'Software Developer',
            it: 'Software Developer',
        },
        company: 'SOGEST S.r.l.',
        location: {
            en: 'Palermo, Italy',
            it: 'Palermo, Italia',
        },
        startDate: '2013-03',
        endDate: '2015-02',
        summary: {
            en: 'Engineered enterprise .NET CRM/ERP desktop modules alongside IoT retail hardware and Android security utilities.',
            it: 'Sviluppo di moduli enterprise .NET per sistemi CRM/ERP affiancato a prototipazione IoT retail e utility di sicurezza Android.',
        },
        highlights: [
            {
                id: 'sogest-crm-erp',
                domain: 'architecture',
                text: {
                    en: 'Enterprise CRM/ERP Engineering: Developed core business modules in C# / .NET (WPF, WCF, Entity Framework) applying MVVM and Dependency Injection patterns to decouple UI from domain logic.',
                    it: 'Ingegneria CRM/ERP Enterprise: Sviluppo di moduli core in C# / .NET (WPF, WCF, Entity Framework) applicando pattern MVVM e Dependency Injection per disaccoppiare UI e logica di dominio.',
                },
                tags: ['C#', '.NET', 'WPF', 'WCF', 'Entity Framework', 'MVVM'],
            },
            {
                id: 'sogest-iot-otp',
                domain: 'product',
                text: {
                    en: 'IoT & Mobile Security: Built an interactive Raspberry Pi multimedia retail kiosk integrated with proximity sensors and touch UI, plus a native Android One-Time Password (OTP) authentication app.',
                    it: 'IoT & Sicurezza Mobile: Realizzazione di un chiosco multimediale retail interattivo su Raspberry Pi con sensori di prossimità e UI touch, più un’app Android nativa per autenticazione One-Time Password (OTP).',
                },
                tags: ['Raspberry Pi', 'IoT', 'Android', 'OTP Security'],
            },
        ],
        stack: ['C#', '.NET', 'WPF', 'WCF', 'Entity Framework', 'Android', 'Raspberry Pi'],
    },
];

export const selectedProducts: readonly SelectedProductEntry[] = [
    {
        id: 'alnetto',
        name: 'AlNetto',
        tagline: {
            en: 'Privacy-First Personal Finance Engine',
            it: 'Motore di Finanza Personale Privacy-First',
        },
        platform: 'Android',
        status: 'live',
        version: 'v1.12.0',
        summary: {
            en: 'Architected a modular Dart Pub Workspace monorepo (alnetto_domain, alnetto_data, alnetto_design_system) with a custom static analyzer plugin (alnetto_lints), integer minor-unit financial math, Drift SQLite persistence, and optional EU GDPR-compliant Firebase sync.',
            it: 'Monorepo modulare Dart Pub Workspace (alnetto_domain, alnetto_data, alnetto_design_system) con plugin di analisi statica custom (alnetto_lints), aritmetica finanziaria in centesimi interi, persistenza Drift SQLite e sync Firebase UE opzionale conforme al GDPR.',
        },
        stack: ['Flutter', 'Dart', 'Dart Pub Workspace', 'Riverpod', 'Drift SQLite', 'Firebase'],
        repoUrl: 'https://github.com/TommasoScalici/alnetto',
        liveUrl: 'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
        caseStudySlug: 'alnetto',
    },
    {
        id: 'tax-code',
        name: 'Tax Code by Tommaso Scalici',
        tagline: {
            en: 'Cross-Device Utility & Multimodal OCR',
            it: 'Utility Cross-Device & OCR Multimodale',
        },
        platform: 'Android & Wear OS',
        status: 'live',
        version: 'v2.0.1',
        summary: {
            en: 'Built an offline-first Flutter + Pure Flutter Wear OS companion app featuring Google Vertex AI Gemini Flash document scanning via Firebase Cloud Functions (Node 24), unified CI/CD, and automated .arb localization tooling.',
            it: 'App Flutter offline-first con companion Pure Flutter per Wear OS, scansione documenti con Google Vertex AI Gemini Flash tramite Firebase Cloud Functions (Node 24), CI/CD unificata e tooling automatico per localizzazione .arb.',
        },
        metrics: [
            {
                value: '5,600+',
                label: { en: 'Organic Total Installs', it: 'Installazioni Organiche Totali' },
            },
            {
                value: '~1,000',
                label: { en: 'Active Devices', it: 'Dispositivi Attivi' },
            },
            {
                value: '~350',
                label: { en: 'Monthly Active Users', it: 'Utenti Attivi Mensili' },
            },
        ],
        stack: ['Flutter', 'Dart', 'Wear OS', 'Vertex AI', 'Gemini Flash', 'Firebase'],
        repoUrl: 'https://github.com/TommasoScalici/tax_code_flutter',
        liveUrl: 'https://play.google.com/store/apps/details?id=tommasoscalici.taxcode',
        caseStudySlug: 'tax-code',
    },
    {
        id: 'smart-spotify-curator',
        name: 'Smart Spotify Playlist Curator',
        tagline: {
            en: 'Deterministic AI Orchestration Utility',
            it: 'Utility di Orchestrazione AI Deterministica',
        },
        platform: 'Web (React 19 + Firebase)',
        status: 'open-source',
        version: 'v1.15.1',
        summary: {
            en: 'Engineered a React 19 + Firebase Cloud Functions Gen 2 app using @google/genai structured outputs (Gemini 3.8 Flash with 3.5 Flash-Lite fallback), deterministic diff-based playlist mutations with dry-run preview, and server-side OAuth 2.0 CSRF boundaries.',
            it: 'Applicazione React 19 + Firebase Cloud Functions Gen 2 con output strutturati @google/genai (fallback dual-model Gemini 3.8 Flash / 3.5 Flash-Lite), mutazioni deterministiche diff-based con anteprima Dry-Run e confini OAuth 2.0 CSRF server-side.',
        },
        stack: ['React 19', 'TypeScript', 'Gemini API', 'Firebase Functions Gen 2', 'OAuth 2.0'],
        repoUrl: 'https://github.com/TommasoScalici/smart-spotify-playlist-curator',
        caseStudySlug: 'smart-spotify-curator',
    },
];

export const educationEntries: readonly EducationEntry[] = [
    {
        id: 'unipa-cs',
        degree: {
            en: 'B.Sc. in Computer Science',
            it: 'Laurea Triennale in Informatica',
        },
        institution: {
            en: 'University of Palermo',
            it: 'Università degli Studi di Palermo',
        },
        period: '2017–2022',
        grade: '99/110',
        focus: {
            en: 'Software Engineering, Algorithms & Data Structures, Computer Vision, Operating Systems',
            it: 'Ingegneria del Software, Algoritmi e Strutture Dati, Computer Vision, Sistemi Operativi',
        },
    },
];

export const secondaryCredentials: readonly SecondaryCredential[] = [
    {
        id: 'vertex-prompt-design',
        title: 'Prompt Design in Vertex AI',
        issuer: 'Google Cloud Skills Boost',
        issuedDate: '2025-10',
    },
];

export const skillGroups: readonly SkillGroup[] = [
    {
        id: 'languages',
        label: { en: 'Languages', it: 'Linguaggi' },
        items: ['TypeScript', 'C#', 'Dart', 'SQL', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
    },
    {
        id: 'frontend-mobile',
        label: { en: 'Frontend & Mobile', it: 'Frontend & Mobile' },
        items: [
            'React',
            'Astro',
            'Angular',
            'Tailwind CSS',
            'Flutter',
            'Wear OS',
            'Riverpod',
            'Zustand',
        ],
    },
    {
        id: 'backend-cloud',
        label: { en: 'Backend & Cloud', it: 'Backend & Cloud' },
        items: [
            '.NET',
            'Node.js',
            'Microsoft Azure',
            'Google Cloud Platform (Cloud Run, Vertex AI)',
            'Firebase (Auth, Firestore, Cloud Functions)',
            'RESTful APIs',
            'Microservices',
        ],
    },
    {
        id: 'applied-ai',
        label: { en: 'Applied AI', it: 'AI Applicata' },
        items: [
            'Google Gemini API (@google/genai)',
            'Azure AI Services',
            'Structured Outputs',
            'Multimodal OCR',
            'Human-in-the-Loop Workflows',
        ],
    },
    {
        id: 'engineering-devops',
        label: { en: 'Engineering & DevOps', it: 'Ingegneria & DevOps' },
        items: [
            'pnpm & Dart Pub Workspaces',
            'GitHub Actions',
            'Azure DevOps',
            'Docker',
            'Vitest',
            'ESLint',
            'very_good_analysis',
        ],
    },
];
