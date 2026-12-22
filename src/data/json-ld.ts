import innerThoughts from '../content/music/inner-thoughts.json';
import randomAccessThoughts from '../content/music/random-access-thoughts.json';
import sinestesie from '../content/music/sinestesie.json';
import theMilkyWayTrajectory from '../content/music/the-milky-way-trajectory.json';
import { activeCertifications, profileIdentity } from './profile';

interface TrackItem {
    name: string;
    duration?: string;
    isrcCode?: string;
}

interface MusicJsonRelease {
    title: string;
    releaseDate?: string;
    genre: string;
    type: 'Album' | 'EP' | 'Single';
    coverImage: string;
    links?: {
        spotify?: string;
        [key: string]: string | undefined;
    };
    tracks?: TrackItem[];
}

export interface FaqSchemaItem {
    readonly question: string;
    readonly answer: string;
}

export interface PageSchemaMeta {
    readonly title?: string;
    readonly description?: string;
    readonly faqItems?: readonly FaqSchemaItem[];
}

const rawReleases: { slug: string; data: MusicJsonRelease }[] = [
    { slug: 'the-milky-way-trajectory', data: theMilkyWayTrajectory as MusicJsonRelease },
    { slug: 'sinestesie', data: sinestesie as MusicJsonRelease },
    { slug: 'random-access-thoughts', data: randomAccessThoughts as MusicJsonRelease },
    { slug: 'inner-thoughts', data: innerThoughts as MusicJsonRelease },
];

const getWebsiteSchema = (origin: string) => ({
    '@type': 'WebSite' as const,
    '@id': `${origin}/#website`,
    url: origin,
    name: profileIdentity.name,
    inLanguage: ['en', 'it'],
    author: { '@id': `${origin}/#person` },
});

const getIdentitySchema = (url: URL, image: string) => ({
    '@type': 'Person' as const,
    '@id': `${url.origin}/#person`,
    name: profileIdentity.name,
    url: url.origin,
    image,
    jobTitle: [...profileIdentity.jobTitles],
    mainEntityOfPage: {
        '@type': 'WebPage' as const,
        '@id': url.toString(),
    },
    knowsAbout: [...profileIdentity.knowsAbout],
    worksFor: { '@type': 'Organization' as const, name: profileIdentity.worksFor },
    hasCredential: activeCertifications.map((cert) => ({
        '@type': 'EducationalOccupationalCredential' as const,
        name: cert.title,
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization' as const, name: cert.issuer },
        identifier: cert.credentialId,
        dateCreated: cert.earnedDate,
        validUntil: cert.expiryDate,
    })),
    sameAs: [
        // Tech & Dev
        'https://github.com/TommasoScalici',
        'https://www.linkedin.com/in/tommasoscalici',
        'https://play.google.com/store/apps/developer?id=Tommaso%C2%A0Scalici',
        'https://stackoverflow.com/users/3150766/tommaso-scalici',

        // Music Stores (Authority)
        'https://open.spotify.com/artist/6KswMpmmtp3tUbWF3TjBgD',
        'https://music.apple.com/artist/tommaso-scalici/1723885661',
        'https://www.deezer.com/artist/249432402',
        'https://tidal.com/browse/artist/44874415',
        'https://music.amazon.com/artists/B0CRLSQVLW',
        'https://music.youtube.com/channel/UC4BMkFEXynC2UUVaav-ICCg',
        'https://tommasoscalici.bandcamp.com/',

        // Social & Personal
        'https://www.instagram.com/tommasoscalici91',
        'https://www.facebook.com/tommasoscaliciproducer', // Page
        'https://www.facebook.com/tommaso.scalici.91/', // Profile
        'https://x.com/Tommaso_Scalici',
        'https://www.tiktok.com/@tommaso.scalici',
        'https://www.threads.net/@tommasoscalici91',
        'https://www.last.fm/it/user/TommasoScalici',
        'https://steamcommunity.com/id/tommasoscalici/',
    ],
});

const makeBreadcrumbs = (items: { name: string; item: string }[]) => ({
    '@type': 'BreadcrumbList' as const,
    itemListElement: items.map((entry, index) => ({
        '@type': 'ListItem' as const,
        position: index + 1,
        name: entry.name,
        item: entry.item,
    })),
});

const getRouteNodes = (url: URL, pageMeta?: PageSchemaMeta): Record<string, unknown>[] => {
    const isItalian = url.pathname === '/it' || url.pathname.startsWith('/it/');
    const prefix = isItalian ? '/it' : '';
    const homeUrl = `${url.origin}${prefix}/`;
    const withoutIt = url.pathname.replace(/^\/it(?=\/|$)/, '');
    const segments = withoutIt
        .replace(/^\/+|\/+$/g, '')
        .split('/')
        .filter(Boolean);

    if (segments.length === 0) {
        return [];
    }

    const pageId = url.toString();
    const websiteRef = { '@id': `${url.origin}/#website` };
    const personRef = { '@id': `${url.origin}/#person` };
    const pageName = pageMeta?.title;
    const pageDescription = pageMeta?.description;
    const first = segments[0];

    if (first === 'projects') {
        if (segments[1]) {
            return [
                {
                    '@type': 'TechArticle' as const,
                    '@id': pageId,
                    url: pageId,
                    ...(pageName ? { headline: pageName, name: pageName } : {}),
                    ...(pageDescription ? { description: pageDescription } : {}),
                    isPartOf: websiteRef,
                    author: personRef,
                },
                makeBreadcrumbs([
                    { name: 'Home', item: homeUrl },
                    {
                        name: isItalian ? 'Progetti' : 'Projects',
                        item: `${url.origin}${prefix}/projects/`,
                    },
                    {
                        name: pageName ?? segments[1],
                        item: pageId,
                    },
                ]),
            ];
        }

        return [
            {
                '@type': 'CollectionPage' as const,
                '@id': pageId,
                url: pageId,
                ...(pageName ? { name: pageName } : {}),
                ...(pageDescription ? { description: pageDescription } : {}),
                isPartOf: websiteRef,
                about: personRef,
                mainEntity: {
                    '@type': 'ItemList' as const,
                    itemListElement: [
                        { '@id': `${url.origin}/apps/taxcode/#app` },
                        { '@id': `${url.origin}/apps/alnetto/#app` },
                    ],
                },
            },
            makeBreadcrumbs([
                { name: 'Home', item: homeUrl },
                {
                    name: isItalian ? 'Progetti' : 'Projects',
                    item: `${url.origin}${prefix}/projects/`,
                },
            ]),
        ];
    }

    if (first === 'music') {
        return [
            {
                '@type': 'CollectionPage' as const,
                '@id': pageId,
                url: pageId,
                ...(pageName ? { name: pageName } : {}),
                ...(pageDescription ? { description: pageDescription } : {}),
                isPartOf: websiteRef,
                about: personRef,
            },
            makeBreadcrumbs([
                { name: 'Home', item: homeUrl },
                { name: isItalian ? 'Musica' : 'Music', item: `${url.origin}${prefix}/music/` },
            ]),
        ];
    }

    if (first === 'about') {
        return [
            {
                '@type': 'ProfilePage' as const,
                '@id': pageId,
                url: pageId,
                ...(pageName ? { name: pageName } : {}),
                ...(pageDescription ? { description: pageDescription } : {}),
                isPartOf: websiteRef,
                mainEntity: personRef,
            },
            makeBreadcrumbs([
                { name: 'Home', item: homeUrl },
                { name: isItalian ? 'Chi Sono' : 'About', item: `${url.origin}${prefix}/about/` },
            ]),
        ];
    }

    if (first === 'cv') {
        return [
            {
                '@type': 'ProfilePage' as const,
                '@id': pageId,
                url: pageId,
                ...(pageName ? { name: pageName } : {}),
                ...(pageDescription ? { description: pageDescription } : {}),
                isPartOf: websiteRef,
                mainEntity: personRef,
            },
            makeBreadcrumbs([
                { name: 'Home', item: homeUrl },
                {
                    name: isItalian ? 'Curriculum Vitae' : 'CV',
                    item: `${url.origin}${prefix}/cv/`,
                },
            ]),
        ];
    }

    if (first === 'uses') {
        return [
            {
                '@type': 'WebPage' as const,
                '@id': pageId,
                url: pageId,
                ...(pageName ? { name: pageName } : {}),
                ...(pageDescription ? { description: pageDescription } : {}),
                isPartOf: websiteRef,
                about: personRef,
            },
            makeBreadcrumbs([
                { name: 'Home', item: homeUrl },
                {
                    name: isItalian ? 'Strumentazione' : 'Uses',
                    item: `${url.origin}${prefix}/uses/`,
                },
            ]),
        ];
    }

    if (first === 'apps' && segments[1]) {
        const appSlug = segments[1];
        const appName =
            appSlug === 'taxcode'
                ? 'Tax Code by Tommaso Scalici'
                : appSlug === 'alnetto'
                  ? 'AlNetto'
                  : appSlug;
        const appUrl = `${url.origin}${prefix}/apps/${appSlug}/`;
        const crumbs = [
            { name: 'Home', item: homeUrl },
            { name: isItalian ? 'Progetti' : 'Projects', item: `${url.origin}${prefix}/projects/` },
            { name: appName, item: appUrl },
        ];

        if (segments[2] && pageName) {
            crumbs.push({ name: pageName, item: pageId });
        }

        const appWebPage =
            segments.length === 2
                ? [
                      {
                          '@type': 'WebPage' as const,
                          '@id': pageId,
                          url: pageId,
                          ...(pageName ? { name: pageName } : {}),
                          ...(pageDescription ? { description: pageDescription } : {}),
                          isPartOf: websiteRef,
                          mainEntity: { '@id': `${url.origin}/apps/${appSlug}/#app` },
                      },
                  ]
                : [];

        return [...appWebPage, makeBreadcrumbs(crumbs)];
    }

    return [];
};

const getSoftwareApplicationsSchema = (origin: string) => [
    {
        '@type': 'SoftwareApplication' as const,
        '@id': `${origin}/apps/taxcode/#app`,
        name: 'Tax Code by Tommaso Scalici',
        description:
            'Offline-first Android and Wear OS app to calculate, verify, and manage Italian Tax Codes (Codice Fiscale), generate Code 39/128 optical barcodes and QR codes, and scan cards with Gemini AI.',
        url: `${origin}/apps/taxcode/`,
        downloadUrl: 'https://play.google.com/store/apps/details?id=tommasoscalici.taxcode',
        installUrl: 'https://play.google.com/store/apps/details?id=tommasoscalici.taxcode',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Android, Wear OS',
        inLanguage: ['en', 'it'],
        featureList: [
            'Offline Italian Tax Code calculation (D.M. 23/12/1976)',
            'Code 39, Code 128 optical barcodes and QR code generation',
            'Ephemeral Gemini AI document scanning',
            'Wear OS smartwatch companion app',
            'Optional Cloud Firestore sync and anonymous Guest Mode',
        ],
        author: { '@id': `${origin}/#person` },
        offers: {
            '@type': 'Offer' as const,
            price: '0',
            priceCurrency: 'EUR',
        },
    },
    {
        '@type': 'SoftwareApplication' as const,
        '@id': `${origin}/apps/alnetto/#app`,
        name: 'AlNetto',
        softwareVersion: '1.12.0',
        description:
            'Privacy-first, local-first Android budgeting app for Safe to Spend ("Al Netto per te") calculations, Accrual vs Monthly Cashflow views, 12-month projections, and JSON/CSV/XLSX export without open-banking credentials.',
        url: `${origin}/apps/alnetto/`,
        downloadUrl: 'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
        installUrl: 'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Android',
        inLanguage: ['en', 'it'],
        featureList: [
            'Safe to Spend ("Al Netto per te") across 8 spending pillars',
            'Accrual ("Spalmato") vs Monthly Cashflow ("Cassa Mese") views',
            '12-month cashflow projection with seasonal peaks and variable bills',
            'Unencrypted manual JSON, CSV, and native Excel (.xlsx) export',
            'Android Jetpack Glance Home Screen widget and local reminders',
        ],
        author: { '@id': `${origin}/#person` },
        offers: {
            '@type': 'Offer' as const,
            price: '0',
            priceCurrency: 'EUR',
        },
    },
];

const getMusicReleasesSchema = (origin: string, albumImages?: Record<string, string>) =>
    rawReleases.map(({ slug, data }) => {
        const spotifyUrl = data.links?.spotify;
        const sameAs = Object.entries(data.links ?? {}).flatMap(([key, value]) =>
            key !== 'spotify' && value ? [value] : [],
        );
        const resolvedImage = albumImages?.[slug];
        const genres = data.genre
            .split('/')
            .map((g) => g.trim())
            .filter(Boolean);

        return {
            '@type': 'MusicAlbum' as const,
            ...(spotifyUrl ? { '@id': spotifyUrl, url: spotifyUrl } : {}),
            ...(sameAs.length > 0 ? { sameAs } : {}),
            name: data.title,
            byArtist: { '@id': `${origin}/#person` },
            ...(data.releaseDate ? { datePublished: data.releaseDate } : {}),
            albumReleaseType:
                data.type === 'EP'
                    ? 'https://schema.org/EPRelease'
                    : 'https://schema.org/AlbumRelease',
            albumProductionType: 'https://schema.org/StudioAlbum' as const,
            recordLabel: { '@type': 'Organization' as const, name: 'Independent' },
            ...(resolvedImage ? { image: resolvedImage } : {}),
            numTracks: data.tracks?.length ?? 0,
            genre: genres,
            track: (data.tracks ?? []).map((t) => ({
                '@type': 'MusicRecording' as const,
                name: t.name,
                ...(t.duration ? { duration: t.duration } : {}),
                ...(t.isrcCode ? { isrcCode: t.isrcCode } : {}),
            })),
        };
    });

const getFaqPageNode = (url: URL, faqItems?: readonly FaqSchemaItem[]) => {
    if (!faqItems || faqItems.length === 0) {
        return [];
    }

    return [
        {
            '@type': 'FAQPage' as const,
            '@id': `${url.toString()}#faq`,
            url: url.toString(),
            mainEntity: faqItems.map((item) => ({
                '@type': 'Question' as const,
                name: item.question,
                acceptedAnswer: {
                    '@type': 'Answer' as const,
                    text: item.answer,
                },
            })),
        },
    ];
};

export const getCombinedSchema = (
    url: URL,
    image: string,
    albumImages?: Record<string, string>,
    pageMeta?: PageSchemaMeta,
) => {
    const cleanPath = url.pathname.replace(/^\/it(?=\/|$)/, '') || '/';
    const isHome = cleanPath === '/';
    const isProjects = cleanPath === '/projects/' || cleanPath === '/projects';
    const isMusic = cleanPath === '/music/' || cleanPath === '/music';
    const isTaxCode = cleanPath.startsWith('/apps/taxcode');
    const isAlNetto = cleanPath.startsWith('/apps/alnetto');

    const allApps = getSoftwareApplicationsSchema(url.origin);
    const scopedApps =
        isHome || isProjects
            ? allApps
            : isTaxCode
              ? allApps.filter((app) => app.name.startsWith('Tax Code'))
              : isAlNetto
                ? allApps.filter((app) => app.name === 'AlNetto')
                : [];

    const scopedMusic = isHome || isMusic ? getMusicReleasesSchema(url.origin, albumImages) : [];

    return {
        '@context': 'https://schema.org',
        '@graph': [
            getWebsiteSchema(url.origin),
            getIdentitySchema(url, image),
            ...getRouteNodes(url, pageMeta),
            ...scopedApps,
            ...scopedMusic,
            ...getFaqPageNode(url, pageMeta?.faqItems),
        ],
    };
};
