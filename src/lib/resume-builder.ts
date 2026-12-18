import {
    cvProfileMeta,
    detailedExperiences,
    educationEntries,
    secondaryCredentials,
    selectedProducts,
    skillGroups,
} from '../data/career';
import { activeCertifications, profileIdentity } from '../data/profile';

export interface ResumeProfileLink {
    readonly network: string;
    readonly username: string;
    readonly url: string;
}

export interface ResumeWorkEntry {
    readonly id: string;
    readonly company: string;
    readonly position: string;
    readonly location: string;
    readonly startDate: string;
    readonly endDate: string;
    readonly summary: string;
    readonly highlights: readonly string[];
    readonly stack: readonly string[];
}

export interface ResumeProjectEntry {
    readonly id: string;
    readonly name: string;
    readonly tagline: string;
    readonly platform: string;
    readonly status: string;
    readonly version: string;
    readonly summary: string;
    readonly metrics?: readonly { readonly value: string; readonly label: string }[];
    readonly stack: readonly string[];
    readonly repoUrl?: string;
    readonly liveUrl?: string;
    readonly caseStudyUrl: string;
}

export interface ResumeEducationEntry {
    readonly institution: string;
    readonly area: string;
    readonly studyType: string;
    readonly period: string;
    readonly score: string;
    readonly focus: string;
}

export interface ResumeCertificateEntry {
    readonly name: string;
    readonly issuer: string;
    readonly date: string;
    readonly expiryDate?: string;
    readonly credentialId?: string;
}

export interface ResumeSkillGroup {
    readonly name: string;
    readonly keywords: readonly string[];
}

export interface ResumePayload {
    readonly basics: {
        readonly name: string;
        readonly label: string;
        readonly email: string;
        readonly url: string;
        readonly summary: string;
        readonly location: {
            readonly city: string;
            readonly region: string;
            readonly countryCode: string;
            readonly remote: string;
        };
        readonly profiles: readonly ResumeProfileLink[];
    };
    readonly work: readonly ResumeWorkEntry[];
    readonly projects: readonly ResumeProjectEntry[];
    readonly education: readonly ResumeEducationEntry[];
    readonly certificates: readonly ResumeCertificateEntry[];
    readonly skills: readonly ResumeSkillGroup[];
    readonly languages: readonly { readonly language: string; readonly fluency: string }[];
    readonly meta: {
        readonly canonical: string;
        readonly cvUrl: string;
        readonly version: string;
    };
}

/**
 * Builds a public, JSON-Resume-compatible payload strictly from the SSOT modules.
 * Private contact data (phone, street address) is intentionally excluded.
 */
export function buildResumePayload(siteOrigin: string): ResumePayload {
    const origin = siteOrigin.replace(/\/+$/, '');

    return {
        basics: {
            name: profileIdentity.name,
            label: cvProfileMeta.targetRole.en,
            email: 'contact@tommasoscalici.dev',
            url: origin,
            summary: cvProfileMeta.summary.en,
            location: {
                city: 'Palermo',
                region: 'Sicily',
                countryCode: 'IT',
                remote: 'Open to Full-Remote EU',
            },
            profiles: [
                {
                    network: 'GitHub',
                    username: 'TommasoScalici',
                    url: 'https://github.com/TommasoScalici',
                },
                {
                    network: 'LinkedIn',
                    username: 'tommasoscalici',
                    url: profileIdentity.linkedinUrl,
                },
                {
                    network: 'Google Play',
                    username: 'Tommaso Scalici',
                    url: 'https://play.google.com/store/apps/developer?id=Tommaso%C2%A0Scalici',
                },
                {
                    network: 'Spotify',
                    username: 'Tommaso Scalici',
                    url: 'https://open.spotify.com/artist/6KswMpmmtp3tUbWF3TjBgD',
                },
            ],
        },
        work: detailedExperiences.map((exp) => ({
            id: exp.id,
            company: exp.company,
            position: exp.role.en,
            location: exp.location.en,
            startDate: exp.startDate,
            endDate: exp.endDate,
            summary: exp.summary.en,
            highlights: exp.highlights.map((bullet) => bullet.text.en),
            stack: exp.stack,
        })),
        projects: selectedProducts.map((product) => ({
            id: product.id,
            name: product.name,
            tagline: product.tagline.en,
            platform: product.platform,
            status: product.status,
            version: product.version,
            summary: product.summary.en,
            ...(product.metrics
                ? {
                      metrics: product.metrics.map((m) => ({
                          value: m.value,
                          label: m.label.en,
                      })),
                  }
                : {}),
            stack: product.stack,
            ...(product.repoUrl ? { repoUrl: product.repoUrl } : {}),
            ...(product.liveUrl ? { liveUrl: product.liveUrl } : {}),
            caseStudyUrl: `${origin}/projects/${product.caseStudySlug}/`,
        })),
        education: educationEntries.map((edu) => ({
            institution: edu.institution.en,
            area: 'Computer Science',
            studyType: edu.degree.en,
            period: edu.period,
            score: edu.grade,
            focus: edu.focus.en,
        })),
        certificates: [
            ...activeCertifications.map((cert) => ({
                name: cert.title,
                issuer: cert.issuer,
                date: cert.earnedDate,
                expiryDate: cert.expiryDate,
                credentialId: cert.credentialId,
            })),
            ...secondaryCredentials.map((cred) => ({
                name: cred.title,
                issuer: cred.issuer,
                date: cred.issuedDate,
            })),
        ],
        skills: skillGroups.map((group) => ({
            name: group.label.en,
            keywords: group.items,
        })),
        languages: [
            { language: 'Italian', fluency: 'Native' },
            { language: 'English', fluency: 'Professional Working Proficiency' },
        ],
        meta: {
            canonical: `${origin}/api/resume.json`,
            cvUrl: `${origin}/cv/`,
            version: '1.0.0',
        },
    };
}
