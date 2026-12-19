import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import {
    computeBrandSsotHash,
    getVersionedOgImagePath,
    OG_IMAGE_HEIGHT,
    OG_IMAGE_WIDTH,
    OG_SSOT_CHUNK_KEY,
    readPngDimensions,
    readPngTextChunk,
} from '../lib/og';
import { brandIdentity, brandLogo, brandOgCard } from './brand';

const ROOT_DIR = process.cwd();

describe('Brand & OG Card SSOT', () => {
    it('keeps brandLogo SVG paths synced with public/favicon.svg', () => {
        const faviconPath = path.join(ROOT_DIR, 'public', 'favicon.svg');
        const faviconSvg = readFileSync(faviconPath, 'utf8');

        for (const svgPath of brandLogo.paths) {
            expect(faviconSvg).toContain(svgPath);
        }
        expect(brandOgCard.title).toBe(brandIdentity.name.toUpperCase());
        expect(brandOgCard.primarySubtitle).toBe(brandIdentity.primaryRole);
        expect(brandOgCard.secondarySubtitle).toBe(brandIdentity.stackLine);
    });

    it('ensures public/og-image.png is 1200x630 and synced with Brand SSOT (run `npm run og:build` if stale)', () => {
        const ogImagePath = path.join(ROOT_DIR, 'public', 'og-image.png');
        expect(existsSync(ogImagePath)).toBe(true);

        const pngBuffer = readFileSync(ogImagePath);
        const dimensions = readPngDimensions(pngBuffer);
        expect(dimensions).toEqual({ width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT });

        const embeddedHash = readPngTextChunk(pngBuffer, OG_SSOT_CHUNK_KEY);
        const expectedHash = computeBrandSsotHash(brandIdentity);
        expect(embeddedHash).toBe(expectedHash);
    });

    it('appends a deterministic content-hash query string to /og-image.png for cache-busting', () => {
        const versioned = getVersionedOgImagePath('/og-image.png');
        expect(versioned).toMatch(/^\/og-image\.png\?v=[0-9a-f]{8}$/);

        expect(getVersionedOgImagePath('/custom-og.png')).toBe('/custom-og.png');
    });
});
