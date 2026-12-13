import { describe, expect, it } from 'vitest';

import { ALNETTO_APP, ALNETTO_CONFIG } from './alnetto';

describe('alnetto data configuration', () => {
    it('contains valid HTTPS policy URL and support email', () => {
        expect(ALNETTO_CONFIG.googleUserPolicyUrl).toMatch(/^https:\/\//);
        expect(ALNETTO_CONFIG.supportEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
        expect(ALNETTO_CONFIG.developerName).toBe('Tommaso Scalici');
    });

    it('exposes clean app identity and coming-soon status without external store links yet', () => {
        expect(ALNETTO_APP.slug).toBe('alnetto');
        expect(ALNETTO_APP.status).toBe('coming-soon');
        expect(ALNETTO_APP.hero.appNamePrefix).toBe('AlNetto');
        expect(ALNETTO_APP.hero.appNameSuffix).toBeUndefined();
        expect(ALNETTO_APP.playStoreUrl).toBeUndefined();
        expect(ALNETTO_APP.repoUrl).toBeUndefined();
    });

    it('provides complete bilingual SEO, feature, and legal definitions', () => {
        expect(ALNETTO_APP.seo.title.en).not.toBe(ALNETTO_APP.seo.title.it);
        expect(ALNETTO_APP.features.items.length).toBe(6);
        expect(ALNETTO_APP.legal.links.length).toBe(3);

        for (const feature of ALNETTO_APP.features.items) {
            expect(feature.icon).toBeTruthy();
            expect(feature.title.en.trim().length).toBeGreaterThan(0);
            expect(feature.title.it.trim().length).toBeGreaterThan(0);
            expect(feature.description.en.trim().length).toBeGreaterThan(0);
            expect(feature.description.it.trim().length).toBeGreaterThan(0);
        }

        for (const link of ALNETTO_APP.legal.links) {
            expect(link.slug).toMatch(/^[a-z0-9-]+$/);
            expect(link.title.en).toBeTruthy();
            expect(link.title.it).toBeTruthy();
        }
    });
});
