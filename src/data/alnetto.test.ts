import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { ALNETTO_APP, ALNETTO_CONFIG } from './alnetto';

const legalFiles = [
    'src/content/legal/alnetto/privacy-policy.md',
    'src/content/legal/alnetto/privacy-policy.it.md',
    'src/content/legal/alnetto/terms-of-service.md',
    'src/content/legal/alnetto/terms-of-service.it.md',
    'src/content/legal/alnetto/data-deletion.md',
    'src/content/legal/alnetto/data-deletion.it.md',
] as const;

describe('alnetto data configuration', () => {
    it('contains valid HTTPS policy URL and support email', () => {
        expect(ALNETTO_CONFIG.googleUserPolicyUrl).toMatch(/^https:\/\//);
        expect(ALNETTO_CONFIG.supportEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
        expect(ALNETTO_CONFIG.developerName).toBe('Tommaso Scalici');
    });

    it('exposes clean app identity and live Google Play & GitHub links', () => {
        expect(ALNETTO_APP.slug).toBe('alnetto');
        expect(ALNETTO_APP.status).toBe('live');
        expect(ALNETTO_APP.hero.appNamePrefix).toBe('AlNetto');
        expect(ALNETTO_APP.hero.appNameSuffix).toBeUndefined();
        expect(ALNETTO_APP.playStoreUrl).toBe(
            'https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto',
        );
        expect(ALNETTO_APP.repoUrl).toBe('https://github.com/TommasoScalici/alnetto');
        expect(ALNETTO_APP.hero.ctaPlayStore).toBeDefined();
        expect(ALNETTO_APP.hero.ctaGitHub).toBeDefined();
        expect(ALNETTO_APP.hero.ctaComingSoon).toBeUndefined();
    });

    it('provides complete bilingual SEO, feature, accessibility, and legal definitions', () => {
        expect(ALNETTO_APP.seo.title.en).not.toBe(ALNETTO_APP.seo.title.it);
        expect(ALNETTO_APP.seo.title.en.length).toBeLessThanOrEqual(65);
        expect(ALNETTO_APP.seo.title.it.length).toBeLessThanOrEqual(65);
        expect(ALNETTO_APP.seo.description.en.length).toBeLessThanOrEqual(160);
        expect(ALNETTO_APP.seo.description.it.length).toBeLessThanOrEqual(160);
        expect(ALNETTO_APP.features.items.length).toBe(6);
        expect(ALNETTO_APP.faq?.items.length).toBeGreaterThanOrEqual(3);
        expect(ALNETTO_APP.legal.links.length).toBe(3);
        expect(ALNETTO_APP.accessibility?.items.length).toBeGreaterThanOrEqual(3);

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

    it('enforces truthfulness and plain-language guardrails (never claims SQLCipher/AES-256, avoids hardcoded versions/internal DB paths, documents .xlsx and waitlist)', () => {
        const serializedApp = JSON.stringify(ALNETTO_APP);
        expect(serializedApp).not.toMatch(/sqlcipher/i);
        expect(serializedApp).not.toMatch(/aes-?256/i);
        expect(serializedApp).not.toMatch(/\bv1\.\d+/i);
        expect(serializedApp).not.toMatch(/pro_waitlist/i);
        expect(serializedApp).not.toMatch(/users\/\{uid\}/i);
        expect(serializedApp).not.toMatch(/allowBackup=/i);
        expect(serializedApp).not.toMatch(/europe-west1/i);
        expect(serializedApp).toContain('.xlsx');
        expect(serializedApp).toMatch(/waitlist/i);

        for (const relPath of legalFiles) {
            const content = readFileSync(resolve(process.cwd(), relPath), 'utf8');
            expect(content).not.toMatch(/sqlcipher/i);
            expect(content).not.toMatch(/aes-?256/i);
            expect(content).not.toMatch(/\bv1\.\d+/i);
            expect(content).not.toMatch(/pro_waitlist/i);
            expect(content).not.toMatch(/users\/\{uid\}/i);
            expect(content).not.toMatch(/allowBackup=/i);
            expect(content).not.toMatch(/request\.auth\.uid/i);
            expect(content).not.toMatch(/europe-west1/i);
            expect(content).toMatch(/2026/);
            if (!relPath.includes('terms-of-service')) {
                expect(content).toContain('.xlsx');
                expect(content).toMatch(/waitlist|lista d’attesa/i);
            }
        }
    });
});
