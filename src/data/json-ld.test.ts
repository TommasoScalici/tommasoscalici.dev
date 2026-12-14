import { describe, expect, it } from 'vitest';

import { getCombinedSchema } from './json-ld';

describe('json-ld', () => {
    describe('getCombinedSchema', () => {
        const url = new URL('https://tommasoscalici.dev/about');
        const image = 'https://tommasoscalici.dev/profile.webp';

        it('should return a schema context and graph', () => {
            const schema = getCombinedSchema(url, image);

            expect(schema['@context']).toBe('https://schema.org');
            expect(Array.isArray(schema['@graph'])).toBe(true);
        });

        it('should correctly build the identity schema within the graph', () => {
            const schema = getCombinedSchema(url, image);
            const graph = schema['@graph'] as Record<string, unknown>[];
            const identityNode = graph.find((node) => node['@type'] === 'Person');

            expect(identityNode).toBeDefined();
            expect(identityNode?.['@id']).toBe('https://tommasoscalici.dev/#person');
            expect(identityNode?.name).toBe('Tommaso Scalici');
            expect(identityNode?.url).toBe('https://tommasoscalici.dev');
            expect(identityNode?.image).toBe(image);
            expect(identityNode?.mainEntityOfPage).toEqual({
                '@type': 'WebPage',
                '@id': 'https://tommasoscalici.dev/about',
            });
            expect(identityNode?.knowsAbout).toContain('.NET');
            expect(identityNode?.knowsAbout).toContain('Flutter');
            expect(identityNode?.knowsAbout).toContain('Cloud AI');
            expect(identityNode?.knowsAbout).toContain('TypeScript');
            expect(identityNode?.knowsAbout).toContain('Progressive Metal');
            expect((identityNode?.worksFor as Record<string, string>).name).toBe('BC Soft S.r.l.');
        });

        it('should include flagship SoftwareApplication nodes linked to person', () => {
            const schema = getCombinedSchema(url, image);
            const graph = schema['@graph'] as Record<string, unknown>[];
            const appNodes = graph.filter((node) => node['@type'] === 'SoftwareApplication');

            expect(appNodes.length).toBe(2);

            const taxCode = appNodes.find((app) => app.name === 'Tax Code by Tommaso Scalici');
            expect(taxCode).toBeDefined();
            expect(taxCode?.url).toBe('https://tommasoscalici.dev/apps/taxcode/');
            expect((taxCode?.author as Record<string, string>)['@id']).toBe(
                'https://tommasoscalici.dev/#person',
            );

            const alNetto = appNodes.find((app) => app.name === 'AlNetto');
            expect(alNetto).toBeDefined();
            expect(alNetto?.url).toBe('https://tommasoscalici.dev/apps/alnetto/');
            expect((alNetto?.author as Record<string, string>)['@id']).toBe(
                'https://tommasoscalici.dev/#person',
            );
        });

        it('should include music releases and resolve cover images without broken paths', () => {
            const albumImages = {
                sinestesie: 'https://tommasoscalici.dev/_astro/sinestesie.hash.webp',
                'the-milky-way-trajectory': 'https://tommasoscalici.dev/_astro/milkyway.hash.webp',
            };

            const schemaWithImages = getCombinedSchema(url, image, albumImages);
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
            expect((milkyWay?.track as unknown[]).length).toBe(10);
            expect(milkyWay?.albumReleaseType).toBe('https://schema.org/AlbumRelease');

            const schemaWithoutImages = getCombinedSchema(url, image);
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
