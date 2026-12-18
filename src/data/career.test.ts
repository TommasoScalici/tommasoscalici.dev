import { describe, expect, it } from 'vitest';

import {
    cvProfileMeta,
    detailedExperiences,
    educationEntries,
    secondaryCredentials,
    selectedProducts,
    skillGroups,
} from './career';

describe('career Single Source of Truth', () => {
    it('exposes complete structured sections for CV, APIs, and Case Studies', () => {
        expect(cvProfileMeta.targetRole.en).toContain('Senior Full-Stack & Cloud AI Engineer');
        expect(detailedExperiences).toHaveLength(2);
        expect(detailedExperiences[0]?.highlights).toHaveLength(5);
        expect(detailedExperiences[1]?.highlights).toHaveLength(2);
        expect(selectedProducts).toHaveLength(3);
        expect(educationEntries).toHaveLength(1);
        expect(secondaryCredentials).toHaveLength(1);
        expect(skillGroups).toHaveLength(5);
    });

    it('enforces NDA and brand-reputation hygiene across all public career entries', () => {
        const serialized = JSON.stringify({
            cvProfileMeta,
            detailedExperiences,
            selectedProducts,
            educationEntries,
            secondaryCredentials,
            skillGroups,
        });

        expect(serialized).not.toMatch(/\beni\b/i);
        expect(serialized).not.toMatch(/italgas/i);
        expect(serialized).not.toMatch(/snam/i);
        expect(serialized).not.toMatch(/italferr/i);
        expect(serialized).not.toMatch(/stayadvisor/i);
        expect(serialized).not.toMatch(/roomlake/i);
        expect(serialized).not.toMatch(/sharepoint/i);
        expect(serialized).not.toMatch(/\bgeap\b/i);
        expect(serialized).not.toMatch(/v6\+/i);
    });

    it('preserves verified timeline dates, degree grade, and Tax Code Play Console metrics', () => {
        const serialized = JSON.stringify({
            detailedExperiences,
            selectedProducts,
            educationEntries,
        });

        expect(serialized).toContain('2021-01');
        expect(serialized).toContain('2013-03');
        expect(serialized).toContain('2015-02');
        expect(serialized).toContain('99/110');
        expect(serialized).toContain('5,600+');
        expect(serialized).toContain('~1,000');
        expect(serialized).toContain('~350');
    });
});
