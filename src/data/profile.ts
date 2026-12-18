export type Locale = 'en' | 'it';

export interface LocalizedText {
    readonly en: string;
    readonly it: string;
}

export interface EngineeringPillar {
    readonly id: 'enterprise' | 'products' | 'ai';
    readonly icon: string;
    readonly title: LocalizedText;
    readonly description: LocalizedText;
    readonly tags: readonly string[];
}

export interface CareerMilestone {
    readonly period: LocalizedText;
    readonly role: LocalizedText;
    readonly organization: LocalizedText;
    readonly summary: LocalizedText;
    readonly accent: 'primary' | 'secondary';
}

export interface CertificationEntry {
    readonly title: string;
    readonly issuer: string;
    readonly earnedDate: string;
    readonly expiryDate: string;
    readonly activeWindow: string;
    readonly credentialId: string;
    readonly certificationNumber: string;
}

export interface PrincipleEntry {
    readonly number: '01' | '02' | '03';
    readonly title: LocalizedText;
    readonly description: LocalizedText;
}

export interface MusicConceptNote {
    readonly releaseTitle: string;
    readonly year: string;
    readonly tag: string;
    readonly summary: LocalizedText;
}

export const profileIdentity = {
    name: 'Tommaso Scalici',
    worksFor: 'BC Soft S.r.l.',
    location: {
        en: 'Palermo, Italy',
        it: 'Palermo, Italia',
    },
    jobTitles: ['Senior Full-Stack & Cloud AI Engineer', 'Software Architect', 'Music Producer'],
    role: {
        en: 'Senior Full-Stack & Cloud AI Engineer · .NET, TypeScript, Flutter, GCP & Azure',
        it: 'Senior Full-Stack & Cloud AI Engineer · .NET, TypeScript, Flutter, GCP & Azure',
    },
    telemetry: {
        en: 'Senior Full-Stack & Cloud AI Engineer · .NET, TypeScript, Flutter, GCP & Azure',
        it: 'Senior Full-Stack & Cloud AI Engineer · .NET, TypeScript, Flutter, GCP & Azure',
    },
    summary: {
        en: 'Senior Full-Stack & Cloud AI Engineer with 10+ years of software engineering foundations across enterprise .NET/Azure systems, React/TypeScript platforms, and offline-first Flutter products.',
        it: 'Senior Full-Stack & Cloud AI Engineer con oltre 10 anni di esperienza tra sistemi enterprise .NET/Azure, piattaforme React/TypeScript e prodotti mobile Flutter offline-first.',
    },
    coreStackList:
        '.NET, C#, GCP, Azure, Flutter, Dart, TypeScript, React, Angular, Astro, Tailwind CSS.',
    linkedinUrl: 'https://www.linkedin.com/in/tommasoscalici',
    knowsAbout: [
        'Software Architecture',
        'Project Analysis',
        '.NET',
        'C#',
        'Google Cloud Platform',
        'Microsoft Azure',
        'Firebase',
        'Flutter',
        'Dart',
        'TypeScript',
        'React',
        'Angular',
        'Astro',
        'Tailwind CSS',
        'Cloud AI',
        'LLM Integration',
        'Gemini API',
        'Progressive Metal',
        'Music Production',
    ],
} as const;

export const engineeringPillars: readonly EngineeringPillar[] = [
    {
        id: 'enterprise',
        icon: 'lucide:server',
        title: {
            en: 'Enterprise & Cloud Architecture',
            it: 'Architetture Enterprise & Cloud',
        },
        description: {
            en: 'Distributed .NET and C# systems, technical and project analysis, and cloud architectures across GCP and Azure designed for long-term maintainability.',
            it: 'Sistemi distribuiti .NET e C#, analisi progettuale e architetture cloud su GCP e Azure progettate per scalabilità e manutenibilità nel lungo periodo.',
        },
        tags: ['.NET', 'C#', 'GCP', 'Azure', 'Project Analysis'],
    },
    {
        id: 'products',
        icon: 'lucide:smartphone',
        title: {
            en: 'Cross-Platform & Web Products',
            it: 'Prodotti Cross-Platform & Web',
        },
        description: {
            en: 'Offline-first Android and Wear OS apps in Flutter and Dart, alongside modern TypeScript web applications.',
            it: 'App Android e Wear OS offline-first in Flutter e Dart e applicazioni web moderne in TypeScript.',
        },
        tags: ['Flutter', 'Dart', 'TypeScript', 'React', 'Angular', 'Astro'],
    },
    {
        id: 'ai',
        icon: 'lucide:sparkles',
        title: {
            en: 'Applied Cloud AI',
            it: 'Cloud AI Applicata',
        },
        description: {
            en: 'Production LLM and Gemini API integrations, ephemeral multimodal OCR, and serverless backends on Firebase and Google Cloud.',
            it: 'Integrazioni LLM e Gemini API in produzione, OCR multimodale effimero e backend serverless su Firebase e Google Cloud.',
        },
        tags: ['LLM Integration', 'Gemini API', 'Cloud AI', 'Firebase'],
    },
] as const;

export const careerSnapshot: readonly CareerMilestone[] = [
    {
        period: { en: '2021–Present', it: '2021–Oggi' },
        role: {
            en: 'Full Stack Software Engineer',
            it: 'Full Stack Software Engineer',
        },
        organization: {
            en: 'BC Soft S.r.l. · Full Remote',
            it: 'BC Soft S.r.l. · Full Remote',
        },
        summary: {
            en: 'Azure microservices (.NET Core 6 + React/TS) with AI/NLP document intelligence and Human-in-the-Loop review, proprietary TravelTech SaaS platforms, React/TypeScript micro-frontends and pnpm monorepos for Tier-1 energy and rail utilities, and cross-platform mobile apps.',
            it: 'Microservizi Azure (.NET Core 6 + React/TS) con AI/NLP per document intelligence e revisione Human-in-the-Loop, piattaforme SaaS TravelTech proprietarie, micro-frontend React/TypeScript e monorepo pnpm per utility energetiche e ferroviarie Tier-1, e app mobile cross-platform.',
        },
        accent: 'primary',
    },
    {
        period: { en: '2023–Present', it: '2023–Oggi' },
        role: {
            en: 'Indie Product Builder',
            it: 'Indie Product Builder',
        },
        organization: {
            en: 'Google Play & Wear OS',
            it: 'Google Play & Wear OS',
        },
        summary: {
            en: 'Independent privacy-first mobile products: Tax Code by Tommaso Scalici (live on Android & Wear OS, 5.6k+ organic installs) and AlNetto (local-first Safe to Spend budgeting engine in Private Beta).',
            it: 'Prodotti mobile indipendenti privacy-first: Tax Code by Tommaso Scalici (live su Android & Wear OS, oltre 5.6k installazioni organiche) e AlNetto (motore local-first per spese fisse e "Al Netto per te" in Private Beta).',
        },
        accent: 'primary',
    },
    {
        period: { en: '2017–2022', it: '2017–2022' },
        role: {
            en: 'B.Sc. in Computer Science (99/110) & Modern Guitar',
            it: 'Laurea in Informatica (99/110) & Chitarra Moderna',
        },
        organization: {
            en: 'University of Palermo · Accademia Lizard',
            it: 'Università degli Studi di Palermo · Accademia Lizard',
        },
        summary: {
            en: 'Bachelor’s Degree in Computer Science (Software Engineering, Algorithms, Computer Vision, Operating Systems) completed alongside modern guitar, harmony, and polyrhythmic arrangement studies at Accademia Lizard Palermo.',
            it: 'Laurea Triennale in Informatica (Ingegneria del Software, Algoritmi, Computer Vision, Sistemi Operativi) conseguita in parallelo agli studi di chitarra moderna, armonia e arrangiamento poliritmico all’Accademia Lizard di Palermo.',
        },
        accent: 'primary',
    },
    {
        period: { en: 'Mar 2013 – Feb 2015', it: 'Mar 2013 – Feb 2015' },
        role: {
            en: 'Software Developer',
            it: 'Software Developer',
        },
        organization: {
            en: 'SOGEST S.r.l. · Palermo',
            it: 'SOGEST S.r.l. · Palermo',
        },
        summary: {
            en: 'Enterprise CRM/ERP modules (MVVM, Dependency Injection, OOP), interactive Raspberry Pi IoT multimedia kiosk with proximity sensors, and secure Android OTP authentication app.',
            it: 'Moduli enterprise per sistemi CRM/ERP (MVVM, Dependency Injection, OOP), chiosco multimediale IoT interattivo su Raspberry Pi con sensori di prossimità e app Android per autenticazione OTP.',
        },
        accent: 'primary',
    },
    {
        period: { en: '2024–Present', it: '2024–Oggi' },
        role: {
            en: 'Independent Music Producer',
            it: 'Produttore Musicale Indipendente',
        },
        organization: {
            en: '4 Independent Releases',
            it: '4 Release Indipendenti',
        },
        summary: {
            en: 'Independent progressive metal albums and EPs shaped through a hybrid guitar, Guitar Pro, and AI-assisted production workflow: The Milky Way: Trajectory, Sinestesie, Random Access Thoughts, Inner Thoughts.',
            it: 'Album ed EP progressive metal indipendenti nati da un workflow ibrido tra chitarra, Guitar Pro e produzione AI-assisted: The Milky Way: Trajectory, Sinestesie, Random Access Thoughts, Inner Thoughts.',
        },
        accent: 'secondary',
    },
] as const;

export const activeCertifications: readonly CertificationEntry[] = [
    {
        title: 'Microsoft Certified: Azure AI Engineer Associate',
        issuer: 'Microsoft',
        earnedDate: '2025-06-20',
        expiryDate: '2027-06-21',
        activeWindow: '2025–2027',
        credentialId: 'FCF30E9F2685F1A5',
        certificationNumber: '6473N5-0F84A4',
    },
    {
        title: 'Microsoft Certified: Azure Developer Associate',
        issuer: 'Microsoft',
        earnedDate: '2025-02-26',
        expiryDate: '2027-02-27',
        activeWindow: '2025–2027',
        credentialId: '5E031DD68FBBEB72',
        certificationNumber: '01A6F3-XC5854',
    },
] as const;

export const engineeringPrinciples: readonly PrincipleEntry[] = [
    {
        number: '01',
        title: {
            en: 'Architecture Before Implementation',
            it: 'Architettura Prima dell’Implementazione',
        },
        description: {
            en: 'Whether designing a distributed .NET service or a 17-minute progressive suite, clear boundaries and structure prevent technical debt.',
            it: 'Che si tratti di un servizio distribuito .NET o di una suite progressive da 17 minuti, confini chiari e struttura prevengono il debito tecnico.',
        },
    },
    {
        number: '02',
        title: {
            en: 'Privacy & Local-First by Default',
            it: 'Privacy e Local-First per Scelta',
        },
        description: {
            en: 'Data stays on the device unless explicit cloud sync adds real value. Strict typing, deterministic math, and zero pre-consent telemetry.',
            it: 'I dati restano sul dispositivo finché la sincronizzazione cloud non aggiunge valore reale. Tipizzazione rigorosa, calcoli deterministici e zero telemetria pre-consenso.',
        },
    },
    {
        number: '03',
        title: {
            en: 'Intentional Subtraction',
            it: 'Sottrazione Intenzionale',
        },
        description: {
            en: 'Removing unnecessary abstractions, client-side JavaScript, and visual clutter until every component and every bar earns its place.',
            it: 'Eliminare astrazioni inutili, JavaScript superfluo e rumore visivo finché ogni componente e ogni battuta non giustificano la propria presenza.',
        },
    },
] as const;

export const musicConceptNotes: readonly MusicConceptNote[] = [
    {
        releaseTitle: 'Random Access Thoughts',
        year: '2025',
        tag: '!RANDOM · ASCII Hex',
        summary: {
            en: 'A crossover between Djent, Prog Metal, and Lofi textures structured like a program lifecycle: from Initialize() through tracks #100021–#70004D (spelling !RANDOM in ASCII hex) to Segmentation Fault and Dispose().',
            it: 'Un incrocio tra Djent, Prog Metal e texture Lofi costruito come il ciclo di vita di un programma: da Initialize() passando per le tracce #100021–#70004D (che in esadecimale ASCII compongono !RANDOM) fino a Segmentation Fault e Dispose().',
        },
    },
    {
        releaseTitle: 'The Milky Way: Trajectory',
        year: '2026',
        tag: '10 Tracks · 17:10 Suite',
        summary: {
            en: 'A 10-track space-rock and progressive metal concept album tracing a voyage from orbital launch across the solar system to the 17:10 closing suite Apex: Proxima Centauri, woven with sci-fi, anime, and JRPG nods.',
            it: 'Un concept album space-rock e progressive metal in 10 tracce, dal lancio orbitale attraverso il sistema solare fino alla suite finale da 17:10 Apex: Proxima Centauri, intrecciato a citazioni sci-fi, anime e JRPG.',
        },
    },
] as const;
