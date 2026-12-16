import { describe, expect, it } from 'vitest';

import {
    activeCertifications,
    careerSnapshot,
    engineeringPillars,
    engineeringPrinciples,
    musicConceptNotes,
    profileIdentity,
} from './profile';

describe('profile Single Source of Truth', () => {
    it('defines 3 engineering pillars, 4 career milestones, 2 active certifications, 3 principles, and 2 music concept notes', () => {
        expect(engineeringPillars).toHaveLength(3);
        expect(careerSnapshot).toHaveLength(4);
        expect(activeCertifications).toHaveLength(2);
        expect(engineeringPrinciples).toHaveLength(3);
        expect(musicConceptNotes).toHaveLength(2);
    });

    it('contains zero legacy SharePoint or volatile GEAP references in public profile data', () => {
        const serialized = JSON.stringify({
            profileIdentity,
            engineeringPillars,
            careerSnapshot,
            activeCertifications,
            engineeringPrinciples,
        });

        expect(serialized).not.toMatch(/sharepoint/i);
        expect(serialized).not.toMatch(/\bgeap\b/i);
    });

    it('exposes only verified active Microsoft Associate certifications expiring in 2027', () => {
        for (const cert of activeCertifications) {
            expect(cert.issuer).toBe('Microsoft');
            expect(cert.credentialId.trim().length).toBeGreaterThan(0);
            expect(cert.certificationNumber.trim().length).toBeGreaterThan(0);
            expect(cert.expiryDate).toMatch(/^2027-/);
        }
    });
});
