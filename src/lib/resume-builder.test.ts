import { describe, expect, it } from 'vitest';

import { buildResumePayload } from './resume-builder';

describe('buildResumePayload', () => {
    const payload = buildResumePayload('https://tommasoscalici.dev/');

    it('normalizes canonical URLs and exposes complete SSOT sections', () => {
        expect(payload.basics.name).toBe('Tommaso Scalici');
        expect(payload.basics.label).toBe('Senior Full-Stack & Cloud AI Engineer');
        expect(payload.meta.canonical).toBe('https://tommasoscalici.dev/api/resume.json');
        expect(payload.meta.cvUrl).toBe('https://tommasoscalici.dev/cv/');

        expect(payload.work).toHaveLength(2);
        expect(payload.projects).toHaveLength(3);
        expect(payload.skills).toHaveLength(5);
        expect(payload.education).toHaveLength(1);
        expect(payload.certificates).toHaveLength(3);
    });

    it('includes verified Tax Code Play Console metrics', () => {
        const taxCode = payload.projects.find((p) => p.id === 'tax-code');
        expect(taxCode).toBeDefined();
        expect(taxCode?.metrics?.map((m) => m.value)).toEqual(['5,600+', '~1,000', '~350']);
    });

    it('never exposes private phone numbers or NDA-excluded names', () => {
        const serialized = JSON.stringify(payload);

        expect('phone' in payload.basics).toBe(false);
        expect(serialized).not.toMatch(/\beni\b/i);
        expect(serialized).not.toMatch(/stayadvisor/i);
        expect(serialized).not.toMatch(/roomlake/i);
        expect(serialized).not.toMatch(/italgas/i);
        expect(serialized).not.toMatch(/snam/i);
        expect(serialized).not.toMatch(/italferr/i);
        expect(serialized).not.toMatch(/sharepoint/i);
        expect(serialized).not.toMatch(/\bgeap\b/i);
    });
});
