import {
    cvProfileMeta,
    detailedExperiences,
    educationEntries,
    secondaryCredentials,
    skillGroups,
} from '../data/career';
import { activeCertifications, profileIdentity } from '../data/profile';

export interface LlmsProjectItem {
    readonly slug: string;
    readonly title: string;
    readonly description: string;
    readonly status: string;
    readonly demoPath?: string;
}

export interface LlmsCaseStudyItem {
    readonly slug: string;
    readonly title: string;
    readonly summary: string;
    readonly status: string;
    readonly timeframe: string;
}

export interface LlmsMusicItem {
    readonly title: string;
    readonly type: string;
    readonly year: string;
    readonly genre: string;
    readonly tracksCount: number;
}

export interface LlmsBuilderInput {
    readonly siteOrigin: string;
    readonly projects: readonly LlmsProjectItem[];
    readonly caseStudies: readonly LlmsCaseStudyItem[];
    readonly music: readonly LlmsMusicItem[];
}

/**
 * Generates /llms.txt dynamically from the SSOT modules and Astro content collections.
 */
export function buildLlmsTxt(input: LlmsBuilderInput): string {
    const origin = input.siteOrigin.replace(/\/+$/, '');

    const skillLines = skillGroups.map(
        (group) => `- **${group.label.en}**: ${group.items.join(', ')}`,
    );

    const experienceLines = detailedExperiences.map(
        (exp) =>
            `- **${exp.startDate} – ${exp.endDate}**: ${exp.role.en} at **${exp.company}** (${exp.location.en}) — ${exp.summary.en}`,
    );

    const educationLines = educationEntries.map(
        (edu) =>
            `- **${edu.period}**: ${edu.degree.en} (${edu.grade}) at **${edu.institution.en}**`,
    );

    const certLines = [
        ...activeCertifications.map(
            (cert) =>
                `- **${cert.title}** (${cert.issuer}) — Active \`${cert.activeWindow}\` (Credential ID: \`${cert.credentialId}\`)`,
        ),
        ...secondaryCredentials.map(
            (cred) => `- **${cred.title}** (${cred.issuer}, ${cred.issuedDate})`,
        ),
    ];

    const caseStudyLines = input.caseStudies.map(
        (cs) =>
            `- [${cs.title}](${origin}/projects/${cs.slug}/) ([IT](${origin}/it/projects/${cs.slug}/)) — \`${cs.status}\` · ${cs.timeframe}: ${cs.summary}`,
    );

    const projectLines = input.projects.map((p) => {
        const target = p.demoPath
            ? p.demoPath.startsWith('http')
                ? p.demoPath
                : `${origin}${p.demoPath}`
            : `${origin}/projects/`;
        return `- [${p.title}](${target}) (\`${p.status}\`): ${p.description}`;
    });

    const musicLines = input.music.map(
        (m) =>
            `- [${m.title}](${origin}/music/): ${m.type} · ${m.genre} (${m.year}, ${m.tracksCount.toString()} tracks)`,
    );

    return [
        `# ${profileIdentity.name}`,
        '',
        `> ${profileIdentity.role.en} · ${profileIdentity.location.en} (Open to Full-Remote EU).`,
        '',
        '## Overview',
        cvProfileMeta.summary.en,
        '',
        '## Site Structure (Hub & Spoke)',
        `- [Home Hub](${origin}/) (\`/it/\`): Compact Studio Bento Hub linking to engineering and music spokes.`,
        `- [Projects & Case Studies](${origin}/projects/) (\`/it/projects/\`): Flagship products, engineering case studies, and 3 core engineering pillars.`,
        `- [Curriculum Vitae](${origin}/cv/) (\`/it/cv/\`): Single-column, print-ready ATS resume.`,
        `- [Music & Playlists](${origin}/music/) (\`/it/music/\`): Independent progressive metal discography, concept notes, and curated focus playlists.`,
        `- [About & Credentials](${origin}/about/) (\`/it/about/\`): Career snapshot, active Microsoft Azure certifications, principles, and direct contact.`,
        `- [Uses & Gear](${origin}/uses/) (\`/it/uses/\`): Development/AI stack, music production gear, and independent artist toolkit.`,
        '',
        '## Core Capabilities & Technical Skills',
        ...skillLines,
        '',
        '## Career & Education',
        ...experienceLines,
        ...educationLines,
        '',
        '## Active Certifications & Credentials',
        ...certLines,
        '',
        '## Engineering Case Studies',
        ...caseStudyLines,
        '',
        '## Featured Products & Open Source',
        ...projectLines,
        '',
        '## Social & Professional Links',
        `- [LinkedIn Profile](${profileIdentity.linkedinUrl}): Professional background and enterprise engineering experience.`,
        '- [GitHub Profile](https://github.com/TommasoScalici): Open-source repositories and code projects.',
        '- [Google Play Developer](https://play.google.com/store/apps/developer?id=Tommaso%C2%A0Scalici): Published Android & Wear OS apps.',
        '- [Spotify Artist](https://open.spotify.com/artist/6KswMpmmtp3tUbWF3TjBgD): Official progressive metal discography on Spotify.',
        '- [YouTube Music](https://music.youtube.com/channel/UC4BMkFEXynC2UUVaav-ICCg): Official music releases and artist channel.',
        '- [Bandcamp](https://tommasoscalici.bandcamp.com/): Lossless streaming and digital releases.',
        '- [Email Contact](mailto:contact@tommasoscalici.dev): Direct contact for engineering and music inquiries.',
        '',
        '## Discography',
        ...musicLines,
        '',
        '## Machine Readable Endpoints & Specifications',
        `- [Resume Data API](${origin}/api/resume.json): Structured JSON Resume endpoint derived from the SSOT.`,
        `- [Projects Data API](${origin}/api/projects.json): JSON endpoint exposing structured project metadata.`,
        `- [Music Data API](${origin}/api/music.json): JSON endpoint exposing structured discography metadata.`,
        `- [Bio Data API](${origin}/api/bio.json): JSON endpoint exposing structured professional biography metadata.`,
        `- [API Catalog](${origin}/.well-known/api-catalog.json): Standardized API discovery specification catalog.`,
        `- [OpenAPI Spec](${origin}/.well-known/openapi.yaml): Full OpenAPI v3 specification for site endpoints.`,
        `- [MCP Config](${origin}/.well-known/mcp/config.json): Model Context Protocol configuration for AI agents.`,
        '',
    ].join('\n');
}
