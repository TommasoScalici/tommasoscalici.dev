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
    readonly period: string;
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
    jobTitles: ['Senior Software Engineer & Architect', 'Progressive Metal Composer'],
    role: {
        en: 'Senior Software Engineer & Architect · Prog Metal Composer',
        it: 'Senior Software Engineer & Architect · Compositore Prog Metal',
    },
    telemetry: {
        en: 'Senior Software Engineer & Architect // Prog Metal Composer',
        it: 'Senior Software Engineer & Architect // Compositore Prog Metal',
    },
    summary: {
        en: 'Senior Software Engineer & Architect specializing in .NET, GCP, Azure, Flutter, TypeScript, and Cloud AI. Away from the IDE, I write and produce progressive metal.',
        it: 'Senior Software Engineer & Architect specializzato in .NET, GCP, Azure, Flutter, TypeScript e Cloud AI. Lontano dall’IDE, scrivo e produco musica progressive metal.',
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
            en: 'Offline-first Android and Wear OS applications in Flutter and Dart alongside strongly typed, high-performance web applications in TypeScript.',
            it: 'App Android e Wear OS offline-first in Flutter e Dart e applicazioni web ad alte prestazioni con TypeScript rigoroso.',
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
            en: 'Pragmatic LLM and Gemini API integrations, ephemeral multimodal OCR extraction, and serverless Firebase and Cloud AI backends.',
            it: 'Integrazione pragmatica di LLM e Gemini API, estrazione OCR multimodale effimera e backend serverless su Firebase e Cloud AI.',
        },
        tags: ['LLM Integration', 'Gemini API', 'Cloud AI', 'Firebase'],
    },
] as const;

export const careerSnapshot: readonly CareerMilestone[] = [
    {
        period: '2010–Present',
        role: {
            en: 'Senior Software Engineer & Architect',
            it: 'Senior Software Engineer & Architect',
        },
        organization: {
            en: 'BC Soft S.r.l.',
            it: 'BC Soft S.r.l.',
        },
        summary: {
            en: 'Enterprise .NET systems, cloud architectures on Azure and GCP, software architecture, and project analysis.',
            it: 'Sistemi enterprise .NET, architetture cloud su Azure e GCP, software architecture e analisi progettuale.',
        },
        accent: 'primary',
    },
    {
        period: '2023–Present',
        role: {
            en: 'Indie Product Builder',
            it: 'Indie Product Builder',
        },
        organization: {
            en: 'Google Play & Wear OS',
            it: 'Google Play & Wear OS',
        },
        summary: {
            en: 'Independent privacy-first mobile products: Tax Code by Tommaso Scalici (live on Android & Wear OS) and AlNetto (local-first expense & budget engine).',
            it: 'Prodotti mobile indipendenti privacy-first: Tax Code by Tommaso Scalici (pubblicata su Android & Wear OS) e AlNetto (motore local-first per spese fisse e budget).',
        },
        accent: 'primary',
    },
    {
        period: '2010–2018',
        role: {
            en: 'Computer Science & Modern Guitar',
            it: 'Informatica & Chitarra Moderna',
        },
        organization: {
            en: 'University & Accademia Lizard',
            it: 'Università & Accademia Lizard',
        },
        summary: {
            en: 'Academic Computer Science foundations paired with formal training in modern guitar, harmony, and polyrhythmic arrangement.',
            it: 'Formazione accademica in Informatica affiancata agli studi di chitarra moderna, armonia e arrangiamento poliritmico.',
        },
        accent: 'primary',
    },
    {
        period: '2024–Present',
        role: {
            en: 'Independent Prog Metal Composer',
            it: 'Compositore Prog Metal Indipendente',
        },
        organization: {
            en: '4 Independent Releases',
            it: '4 Release Indipendenti',
        },
        summary: {
            en: 'Writing, arranging, mixing, and independently releasing progressive metal albums and EPs: The Milky Way: Trajectory, Sinestesie, Random Access Thoughts, Inner Thoughts.',
            it: 'Scrittura, arrangiamento, mix e pubblicazione indipendente di album ed EP progressive metal: The Milky Way: Trajectory, Sinestesie, Random Access Thoughts, Inner Thoughts.',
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
            en: 'Whether designing a distributed .NET service or a 17-minute progressive suite, clear boundaries and intentional pacing prevent structural debt.',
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
            en: 'Ruthless Subtraction',
            it: 'Sottrazione Intenzionale',
        },
        description: {
            en: 'Cutting unnecessary abstractions, runtime JavaScript, and decorative noise until every component and every note earns its place.',
            it: 'Eliminare astrazioni inutili, JavaScript superfluo e rumore decorativo finché ogni componente e ogni battuta non giustificano la propria presenza.',
        },
    },
] as const;

export const musicConceptNotes: readonly MusicConceptNote[] = [
    {
        releaseTitle: 'Random Access Thoughts',
        year: '2025',
        tag: '#100021 · ASCII Hex',
        summary: {
            en: 'A crossover between Djent, Prog Metal, and Lofi textures anchored around Track #100021 ("Segmentation Fault") and an ASCII hex R-A-N-D-O-M motif woven into the tracklist.',
            it: 'Un ponte tra Djent, Prog Metal e texture Lofi costruito attorno alla traccia #100021 ("Segmentation Fault") e a un motivo nascosto in esadecimale ASCII R-A-N-D-O-M.',
        },
    },
    {
        releaseTitle: 'The Milky Way: Trajectory',
        year: '2026',
        tag: '17:10 Suite',
        summary: {
            en: 'A four-part space-rock and progressive metal concept arc moving from orbital ignition to deep-space drift, culminating in the 17:10 closing suite.',
            it: 'Un arco narrativo space-rock e progressive metal in quattro movimenti, dall’accensione orbitale alla deriva profonda fino alla suite finale da 17:10.',
        },
    },
] as const;
