import { profileIdentity } from './profile';

export interface ToolItem {
    name: string;
    description?: string | Record<string, string>;
    url?: string;
    isSponsored?: boolean;
}

export interface UsesCategory {
    tier: 'primary' | 'secondary';
    title: string | Record<string, string>;
    items: ToolItem[];
}

export const usesData: UsesCategory[] = [
    {
        tier: 'primary',
        title: {
            en: 'Development & AI Stack',
            it: 'Stack di Sviluppo & AI',
        },
        items: [
            {
                name: 'Google Antigravity',
                description: {
                    en: 'AI-first agentic development platform powered by Gemini.',
                    it: 'Piattaforma di sviluppo agentica AI-first basata su Gemini.',
                },
                url: 'https://antigravity.google/',
            },
            {
                name: 'Gemini',
                description: {
                    en: 'Daily driver LLM for reasoning, architecture, and coding.',
                    it: 'Modello quotidiano per ragionamento, architettura e sviluppo.',
                },
                url: 'https://gemini.google.com/',
            },
            {
                name: 'Core Stack',
                description: {
                    en: profileIdentity.coreStackList,
                    it: profileIdentity.coreStackList,
                },
            },
            {
                name: 'Git & GitHub',
                description: {
                    en: 'Version control, CI/CD, and open-source hosting.',
                    it: 'Controllo versione, CI/CD e repository open source.',
                },
                url: 'https://github.com/',
            },
            {
                name: 'Cloudflare, GCP & Firebase',
                description: {
                    en: 'Edge hosting, Google Cloud, Firestore, Auth, and serverless infrastructure.',
                    it: 'Edge hosting, Google Cloud, Firestore, Auth e infrastruttura serverless.',
                },
                url: 'https://www.cloudflare.com/',
            },
        ],
    },
    {
        tier: 'primary',
        title: {
            en: 'Music Production & Gear',
            it: 'Produzione Musicale & Gear',
        },
        items: [
            {
                name: 'Schecter Diamond Omen 7 Extreme',
                description: {
                    en: '7-string for heavy riffing and extended-range prog arrangements.',
                    it: '7 corde per riff pesanti e arrangiamenti prog a estensione ampliata.',
                },
            },
            {
                name: 'Ibanez GRG170DX',
                description: {
                    en: 'Reliable 6-string workhorse.',
                    it: '6 corde affidabile da studio e composizione.',
                },
            },
            {
                name: 'Guitar Pro 8',
                description: {
                    en: 'Score writing, polyrhythms, and transcription.',
                    it: 'Notazione, poliritmie e trascrizione.',
                },
                url: 'https://www.guitar-pro.com/?ae=1200',
                isSponsored: true,
            },
            {
                name: 'Fender Studio',
                description: {
                    en: 'DAW for multitrack recording, mixing, and arrangement.',
                    it: 'DAW per registrazione multitraccia, mix e arrangiamento.',
                },
                url: 'https://it.fender.com/pages/fender-studio',
            },
            {
                name: 'Google Flow Music',
                description: {
                    en: 'AI-assisted music workspace for sketching concepts and evolving arrangements.',
                    it: 'Ambiente musicale AI-assisted per dare forma a concept e arrangiamenti.',
                },
                url: 'https://www.flowmusic.app/invite/GRDKS4',
                isSponsored: true,
            },
        ],
    },
    {
        tier: 'secondary',
        title: {
            en: 'Curator & Indie Artist Toolkit',
            it: 'Toolkit Artisti Indipendenti & Curatori',
        },
        items: [
            {
                name: 'Ditto Music',
                description: {
                    en: 'Independent music distributor with unlimited releases.',
                    it: 'Distributore musicale indipendente con release illimitate.',
                },
                url: 'https://vrlps.co/iyizd55/cp',
                isSponsored: true,
            },
            {
                name: 'artist.tools',
                description: {
                    en: 'Playlist vetting to avoid bot playlists and fake streams.',
                    it: 'Verifica playlist per evitare bot e stream artificiali.',
                },
                url: 'https://artist.tools/?via=tommaso',
                isSponsored: true,
            },
            {
                name: 'Songstats',
                description: {
                    en: 'Music analytics platform for independent artists and labels.',
                    it: 'Piattaforma di analytics musicale per artisti indipendenti ed etichette.',
                },
                url: 'https://songstats.com/app?ref=TOMMASOSCALICI',
                isSponsored: true,
            },
            {
                name: 'PlaylistPanda',
                description: {
                    en: 'Submission platform for independent Spotify playlist curators.',
                    it: 'Piattaforma di submission verso curatori indipendenti di playlist Spotify.',
                },
                url: 'https://playlistpanda.com/c/tommaso-scalici?ref=cmpv54w9b000704jnxq0d5ljw',
                isSponsored: true,
            },
            {
                name: 'SubmitLink',
                description: {
                    en: 'Smart links and playlist submission platform.',
                    it: 'Smart link e piattaforma per submission a playlist.',
                },
                url: 'https://www.submitlink.io/c/tommasoscalici?via=tommasoscalici&s=tommasoscalici.dev',
                isSponsored: true,
            },
            {
                name: 'Groover',
                description: {
                    en: 'Pitching platform for curators, blogs, and independent labels.',
                    it: 'Piattaforma di invio brani verso curatori, blog ed etichette indipendenti.',
                },
                url: 'https://groover.co/band/referral/2-TOMMASO-64CA8/',
                isSponsored: true,
            },
        ],
    },
];
