import { describe, expect, it } from 'vitest';

import { getCombinedSchema } from './json-ld';

describe('json-ld', () => {
    describe('getCombinedSchema', () => {
        const url = new URL('https://tommasoscalici.dev/about/');
        const image = 'https://tommasoscalici.dev/profile.webp';

        it('should return a schema context, graph, and WebSite node', () => {
            const schema = getCombinedSchema(url, image);

            expect(schema['@context']).toBe('https://schema.org');
            expect(Array.isArray(schema['@graph'])).toBe(true);

            const graph = schema['@graph'] as Record<string, unknown>[];
            const websiteNode = graph.find((node) => node['@type'] === 'WebSite');
            expect(websiteNode).toBeDefined();
            expect(websiteNode?.['@id']).toBe('https://tommasoscalici.dev/#website');
            expect(websiteNode?.inLanguage).toEqual(['en', 'it']);
        });

        it('should build the Person identity schema with unified stack and active Microsoft credentials', () => {
            const schema = getCombinedSchema(url, image);
            const graph = schema['@graph'] as Record<string, unknown>[];
            const identityNode = graph.find((node) => node['@type'] === 'Person');

            expect(identityNode).toBeDefined();
            expect(identityNode?.['@id']).toBe('https://tommasoscalici.dev/#person');
            expect(identityNode?.name).toBe('Tommaso Scalici');
            expect(identityNode?.url).toBe('https://tommasoscalici.dev');
            expect(identityNode?.image).toBe(image);
            expect(identityNode?.jobTitle).toContain('Senior Full-Stack & Cloud AI Engineer');
            expect(identityNode?.mainEntityOfPage).toEqual({
                '@type': 'WebPage',
                '@id': 'https://tommasoscalici.dev/about/',
            });
            expect(identityNode?.knowsAbout).toContain('.NET');
            expect(identityNode?.knowsAbout).toContain('Google Cloud Platform');
            expect(identityNode?.knowsAbout).toContain('Microsoft Azure');
            expect(identityNode?.knowsAbout).toContain('Firebase');
            expect(identityNode?.knowsAbout).toContain('Flutter');
            expect(identityNode?.knowsAbout).toContain('Angular');
            expect(identityNode?.knowsAbout).toContain('Project Analysis');
            expect(identityNode?.knowsAbout).toContain('Gemini API');
            expect(identityNode?.knowsAbout).toContain('Progressive Metal');
            expect(identityNode?.knowsAbout).not.toContain('SharePoint');
            expect((identityNode?.worksFor as Record<string, string>).name).toBe('BC Soft S.r.l.');

            const credentials = identityNode?.hasCredential as Record<string, unknown>[];
            expect(credentials).toHaveLength(2);
            expect(credentials.map((c) => c.identifier)).toEqual([
                'FCF30E9F2685F1A5',
                '5E031DD68FBBEB72',
            ]);
            for (const cred of credentials) {
                expect(cred['@type']).toBe('EducationalOccupationalCredential');
                expect(cred.validUntil).toMatch(/^2027-/);
            }
        });

        it('should emit route-specific CollectionPage, ProfilePage, WebPage, and BreadcrumbList nodes', () => {
            const homeGraph = getCombinedSchema(new URL('https://tommasoscalici.dev/'), image)[
                '@graph'
            ] as Record<string, unknown>[];
            expect(homeGraph.some((node) => node['@type'] === 'BreadcrumbList')).toBe(false);
            expect(homeGraph.some((node) => node['@type'] === 'SoftwareApplication')).toBe(true);
            expect(homeGraph.some((node) => node['@type'] === 'MusicAlbum')).toBe(true);

            const projectsGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/projects/'),
                image,
                undefined,
                { title: 'Projects', description: 'Projects desc' },
            )['@graph'] as Record<string, unknown>[];
            expect(projectsGraph.some((node) => node['@type'] === 'CollectionPage')).toBe(true);
            const projectsCrumbs = projectsGraph.find(
                (node) => node['@type'] === 'BreadcrumbList',
            ) as { itemListElement: { name: string }[] };
            expect(projectsCrumbs.itemListElement.map((i) => i.name)).toEqual(['Home', 'Projects']);

            const caseStudyGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/projects/ai-document-intelligence/'),
                image,
                undefined,
                { title: 'AI Document Intelligence Platform', description: 'Case study desc' },
            )['@graph'] as Record<string, unknown>[];
            expect(caseStudyGraph.some((node) => node['@type'] === 'TechArticle')).toBe(true);
            const caseStudyCrumbs = caseStudyGraph.find(
                (node) => node['@type'] === 'BreadcrumbList',
            ) as { itemListElement: { name: string }[] };
            expect(caseStudyCrumbs.itemListElement.map((i) => i.name)).toEqual([
                'Home',
                'Projects',
                'AI Document Intelligence Platform',
            ]);

            const itCaseStudyGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/it/projects/tax-code/'),
                image,
                undefined,
                { title: 'Tax Code — Cross-Device & OCR Gemini', description: 'IT case study' },
            )['@graph'] as Record<string, unknown>[];
            expect(itCaseStudyGraph.some((node) => node['@type'] === 'TechArticle')).toBe(true);
            const itCaseStudyCrumbs = itCaseStudyGraph.find(
                (node) => node['@type'] === 'BreadcrumbList',
            ) as { itemListElement: { name: string }[] };
            expect(itCaseStudyCrumbs.itemListElement.map((i) => i.name)).toEqual([
                'Home',
                'Progetti',
                'Tax Code — Cross-Device & OCR Gemini',
            ]);

            const itMusicGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/it/music/'),
                image,
            )['@graph'] as Record<string, unknown>[];
            expect(itMusicGraph.some((node) => node['@type'] === 'CollectionPage')).toBe(true);
            const itMusicCrumbs = itMusicGraph.find(
                (node) => node['@type'] === 'BreadcrumbList',
            ) as { itemListElement: { name: string }[] };
            expect(itMusicCrumbs.itemListElement.map((i) => i.name)).toEqual(['Home', 'Musica']);

            const aboutGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/about/'),
                image,
            )['@graph'] as Record<string, unknown>[];
            const profilePage = aboutGraph.find((node) => node['@type'] === 'ProfilePage');
            expect(profilePage).toBeDefined();
            expect(profilePage?.mainEntity).toEqual({
                '@id': 'https://tommasoscalici.dev/#person',
            });

            const cvGraph = getCombinedSchema(new URL('https://tommasoscalici.dev/cv/'), image)[
                '@graph'
            ] as Record<string, unknown>[];
            expect(cvGraph.some((node) => node['@type'] === 'ProfilePage')).toBe(true);
            const cvCrumbs = cvGraph.find((node) => node['@type'] === 'BreadcrumbList') as {
                itemListElement: { name: string }[];
            };
            expect(cvCrumbs.itemListElement.map((i) => i.name)).toEqual(['Home', 'CV']);

            const usesGraph = getCombinedSchema(new URL('https://tommasoscalici.dev/uses/'), image)[
                '@graph'
            ] as Record<string, unknown>[];
            expect(usesGraph.some((node) => node['@type'] === 'WebPage')).toBe(true);
            expect(usesGraph.some((node) => node['@type'] === 'BreadcrumbList')).toBe(true);

            const appGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/apps/taxcode/'),
                image,
                undefined,
                {
                    title: 'Tax Code',
                    description: 'Tax Code desc',
                    faqItems: [{ question: 'Q1', answer: 'A1' }],
                },
            )['@graph'] as Record<string, unknown>[];
            const appWebPage = appGraph.find((node) => node['@type'] === 'WebPage');
            expect(appWebPage?.mainEntity).toEqual({
                '@id': 'https://tommasoscalici.dev/apps/taxcode/#app',
            });
            expect(appGraph.some((node) => node['@type'] === 'FAQPage')).toBe(true);
            expect(appGraph.filter((node) => node['@type'] === 'SoftwareApplication')).toHaveLength(
                1,
            );
            expect(appGraph.some((node) => node['@type'] === 'MusicAlbum')).toBe(false);
            const appCrumbs = appGraph.find((node) => node['@type'] === 'BreadcrumbList') as {
                itemListElement: { name: string }[];
            };
            expect(appCrumbs.itemListElement.map((i) => i.name)).toEqual([
                'Home',
                'Projects',
                'Tax Code by Tommaso Scalici',
            ]);

            const privacyGraph = getCombinedSchema(
                new URL('https://tommasoscalici.dev/privacy-policy/'),
                image,
            )['@graph'] as Record<string, unknown>[];
            expect(privacyGraph.some((node) => node['@type'] === 'SoftwareApplication')).toBe(
                false,
            );
            expect(privacyGraph.some((node) => node['@type'] === 'MusicAlbum')).toBe(false);
        });

        it('should include flagship SoftwareApplication nodes linked to person on projects route', () => {
            const schema = getCombinedSchema(
                new URL('https://tommasoscalici.dev/projects/'),
                image,
            );
            const graph = schema['@graph'] as Record<string, unknown>[];
            const appNodes = graph.filter((node) => node['@type'] === 'SoftwareApplication');

            expect(appNodes.length).toBe(2);

            const taxCode = appNodes.find((app) => app.name === 'Tax Code by Tommaso Scalici');
            expect(taxCode).toBeDefined();
            expect(taxCode?.url).toBe('https://tommasoscalici.dev/apps/taxcode/');
            expect(Array.isArray(taxCode?.featureList)).toBe(true);
            expect((taxCode?.author as Record<string, string>)['@id']).toBe(
                'https://tommasoscalici.dev/#person',
            );

            const alNetto = appNodes.find((app) => app.name === 'AlNetto');
            expect(alNetto).toBeDefined();
            expect(alNetto?.url).toBe('https://tommasoscalici.dev/apps/alnetto/');
            expect(alNetto?.downloadUrl).toBe(
                'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
            );
            expect(alNetto?.installUrl).toBe(
                'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
            );
            expect(alNetto?.softwareVersion).toBeUndefined();
            expect((alNetto?.author as Record<string, string>)['@id']).toBe(
                'https://tommasoscalici.dev/#person',
            );
        });

        it('should include music releases on music route and resolve cover images without broken paths', () => {
            const musicUrl = new URL('https://tommasoscalici.dev/music/');
            const albumImages = {
                sinestesie: 'https://tommasoscalici.dev/_astro/sinestesie.hash.webp',
                'the-milky-way-trajectory': 'https://tommasoscalici.dev/_astro/milkyway.hash.webp',
            };

            const schemaWithImages = getCombinedSchema(musicUrl, image, albumImages);
            const graphWithImages = schemaWithImages['@graph'] as Record<string, unknown>[];
            const musicNodes = graphWithImages.filter((node) => node['@type'] === 'MusicAlbum');

            expect(musicNodes.length).toBe(4);

            const sinestesie = musicNodes.find((album) => album.name === 'Sinestesie');
            expect(sinestesie).toBeDefined();
            expect(sinestesie?.datePublished).toBe('2026-02-06');
            expect(sinestesie?.genre).toContain('Progressive Metal');
            expect(sinestesie?.image).toBe(
                'https://tommasoscalici.dev/_astro/sinestesie.hash.webp',
            );
            expect((sinestesie?.track as unknown[]).length).toBe(4);
            expect((sinestesie?.byArtist as Record<string, string>)['@id']).toBe(
                'https://tommasoscalici.dev/#person',
            );

            const milkyWay = musicNodes.find((album) => album.name === 'The Milky Way: Trajectory');
            expect(milkyWay).toBeDefined();
            expect(milkyWay?.datePublished).toBe('2026-10-02');
            expect(milkyWay?.url).toBe('https://open.spotify.com/album/0kifvMwkFzF0ofbTqzyr8p');
            expect(milkyWay?.sameAs).toEqual([
                'https://www.deezer.com/album/1040806382',
                'https://tidal.com/browse/album/547336883',
                'https://music.amazon.com/albums/B0HC1X2CSS',
                'https://music.youtube.com/playlist?list=OLAK5uy_npKMijZR-XZCC-A9pYEbgDyA8cT9JNXAA',
                'https://tommasoscalici.bandcamp.com/album/the-milky-way-trajectory',
            ]);
            expect(milkyWay?.recordLabel).toEqual({
                '@type': 'Organization',
                name: 'Independent',
            });
            const milkyWayTracks = milkyWay?.track as { isrcCode?: string }[];
            expect(milkyWayTracks.length).toBe(10);
            expect(milkyWayTracks.map((t) => t.isrcCode)).toEqual([
                'GXLF32627269',
                'GXLF32627270',
                'GXLF32627271',
                'GXLF32627272',
                'GXLF32627273',
                'GXLF32627274',
                'GXLF32627275',
                'GXLF32627276',
                'GXLF32627277',
                'GXLF32627278',
            ]);
            expect(milkyWay?.albumReleaseType).toBe('https://schema.org/AlbumRelease');

            const schemaWithoutImages = getCombinedSchema(musicUrl, image);
            const graphWithoutImages = schemaWithoutImages['@graph'] as Record<string, unknown>[];
            const musicWithoutImages = graphWithoutImages.filter(
                (node) => node['@type'] === 'MusicAlbum',
            );
            for (const album of musicWithoutImages) {
                expect(album.image).toBeUndefined();
            }
        });
    });
});
