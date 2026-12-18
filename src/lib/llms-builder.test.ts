import { describe, expect, it } from 'vitest';

import { buildLlmsTxt } from './llms-builder';

describe('buildLlmsTxt', () => {
    const output = buildLlmsTxt({
        siteOrigin: 'https://tommasoscalici.dev/',
        projects: [
            {
                slug: 'tax-code-flutter',
                title: 'Tax Code by Tommaso Scalici',
                description: 'Android & Wear OS utility',
                status: 'live',
                demoPath: '/apps/taxcode/',
            },
        ],
        caseStudies: [
            {
                slug: 'ai-document-intelligence',
                title: 'AI Document Intelligence Platform',
                summary: 'Enterprise Azure microservices and NLP workflows.',
                status: 'nda-anonymized',
                timeframe: '2022–2024',
            },
        ],
        music: [
            {
                title: 'The Milky Way: Trajectory',
                type: 'Album',
                year: '2026',
                genre: 'Space Rock / Progressive Metal',
                tracksCount: 10,
            },
        ],
    });

    it('includes /cv/, /api/resume.json, dynamic case studies, and certifications', () => {
        expect(output).toContain('https://tommasoscalici.dev/cv/');
        expect(output).toContain('https://tommasoscalici.dev/api/resume.json');
        expect(output).toContain('https://tommasoscalici.dev/projects/ai-document-intelligence/');
        expect(output).toContain('Microsoft Certified: Azure AI Engineer Associate');
        expect(output).toContain('Prompt Design in Vertex AI');
    });

    it('contains zero NDA or brand-excluded leaks', () => {
        expect(output).not.toMatch(/\beni\b/i);
        expect(output).not.toMatch(/stayadvisor/i);
        expect(output).not.toMatch(/roomlake/i);
        expect(output).not.toMatch(/italgas/i);
        expect(output).not.toMatch(/snam/i);
        expect(output).not.toMatch(/italferr/i);
        expect(output).not.toMatch(/sharepoint/i);
        expect(output).not.toMatch(/\bgeap\b/i);
    });
});
