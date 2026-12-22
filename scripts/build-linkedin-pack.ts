import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { extractText } from 'unpdf';

interface ResumeWorkItem {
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

interface ResumeProjectItem {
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

interface ResumePayload {
    readonly basics: {
        readonly name: string;
        readonly label: string;
        readonly email: string;
        readonly url: string;
        readonly summary: string;
    };
    readonly work: readonly ResumeWorkItem[];
    readonly projects: readonly ResumeProjectItem[];
    readonly certificates: readonly {
        readonly name: string;
        readonly issuer: string;
        readonly date: string;
        readonly expiryDate?: string;
        readonly credentialId?: string;
    }[];
}

interface CliOptions {
    readonly exportPath: string;
    readonly outPath: string;
}

const HEADLINE_LIMIT = 220;
const ABOUT_LIMIT = 2600;

const EU_KEYWORDS: readonly string[] = [
    'Senior',
    'Full-Stack',
    'Cloud AI',
    '.NET',
    'TypeScript',
    'React',
    'Flutter',
    'Azure',
    'Google Cloud',
    'Gemini',
    'Remote',
    'AI-102',
    'AZ-204',
    'AlNetto',
    'Tax Code',
    'Smart Spotify',
];

const FORBIDDEN_PATTERNS: readonly RegExp[] = [
    /\bStayAdvisor\b/i,
    /\bRoomLake\b/i,
    /\bItalgas\b/i,
    /\bSNAM\b/i,
    /\bItalferr\b/i,
    /\bSharePoint\b/i,
    /\bGEAP\b/i,
];

function parseCliArgs(argv: readonly string[]): CliOptions {
    let exportPath = path.resolve('.career-private', 'linkedin-export.pdf');
    let outPath = path.resolve('.career-private', 'linkedin-sync-pack.md');

    for (const arg of argv) {
        if (arg.startsWith('--export=')) {
            exportPath = path.resolve(arg.slice('--export='.length));
        } else if (arg.startsWith('--out=')) {
            outPath = path.resolve(arg.slice('--out='.length));
        }
    }

    return { exportPath, outPath };
}

function assertLengthLimit(label: string, text: string, max: number): number {
    const len = text.length;
    if (len > max) {
        throw new Error(
            `${label} exceeds LinkedIn limit (${len.toString()} > ${max.toString()} chars).`,
        );
    }
    return len;
}

function assertNoLeaks(content: string): void {
    for (const pattern of FORBIDDEN_PATTERNS) {
        if (pattern.test(content)) {
            throw new Error(
                `NDA/reputation hygiene check failed: matched forbidden pattern ${pattern.source}.`,
            );
        }
    }
}

async function auditExportPdf(exportPath: string): Promise<string> {
    if (!existsSync(exportPath)) {
        return [
            '## 0. Audit Status — Baseline Mode',
            '',
            `No official LinkedIn PDF export found at \`${exportPath}\`.`,
            '',
            'To run a live diff audit:',
            '1. Open your LinkedIn profile (`linkedin.com/in/tommasoscalici`) -> **More / Resources -> Save to PDF**.',
            '2. Save the file to `.career-private/linkedin-export.pdf`.',
            '3. Re-run `npm run linkedin:pack`.',
            '',
        ].join('\n');
    }

    const buffer = await readFile(exportPath);
    const { totalPages, text } = await extractText(new Uint8Array(buffer), { mergePages: true });
    const normalized = text.replace(/\s+/g, ' ').trim();

    const keywordRows = EU_KEYWORDS.map((kw) => {
        const present = normalized.toLowerCase().includes(kw.toLowerCase());
        return `| \`${kw}\` | ${present ? 'PRESENT' : 'MISSING'} |`;
    });

    const leakMatches = FORBIDDEN_PATTERNS.filter((p) => p.test(normalized)).map((p) => p.source);

    return [
        '## 0. Diff Audit Summary (vs Official LinkedIn PDF Export)',
        '',
        `- **Source PDF:** \`${exportPath}\` (${totalPages.toString()} page(s), ${normalized.length.toString()} extracted chars)`,
        `- **NDA / Reputation Hygiene:** ${leakMatches.length === 0 ? 'CLEAN (0 leaks detected)' : `WARN — matched: ${leakMatches.join(', ')}`}`,
        '',
        '| EU Recruiter Keyword | Status in Current Export |',
        '| :--- | :---: |',
        ...keywordRows,
        '',
    ].join('\n');
}

async function main(): Promise<void> {
    const options = parseCliArgs(process.argv.slice(2));
    const resumePath = path.resolve('dist', 'api', 'resume.json');

    if (!existsSync(resumePath)) {
        throw new Error(`Missing ${resumePath}. Run "npm run build" first.`);
    }

    const rawResume = await readFile(resumePath, 'utf-8');
    const resume = JSON.parse(rawResume) as ResumePayload;

    const headlineA =
        'Senior Full-Stack & Cloud AI Engineer | .NET, TypeScript, React, Flutter | Azure AI & GCP Gemini | Building Applied AI & Privacy-First Products';
    const headlineB =
        'Senior Product & Cloud AI Engineer | Building End-to-End Systems with .NET, React/TS, Flutter, Azure & GCP | Azure AI (AI-102) & Developer (AZ-204)';

    const lenA = assertLengthLimit('Headline Option A', headlineA, HEADLINE_LIMIT);
    const lenB = assertLengthLimit('Headline Option B', headlineB, HEADLINE_LIMIT);

    const taxCode = resume.projects.find((p) => p.id === 'tax-code');
    const taxCodeMetrics = taxCode?.metrics
        ? taxCode.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(', ')
        : '5,600+ organic installs';

    const aboutText = [
        'I’m a Senior Full-Stack & Cloud AI Engineer based in Italy (open to Remote EU roles), focused on turning complex requirements into maintainable, production-ready software—from distributed cloud backends to polished web and mobile products.',
        '',
        'Over the past decade across enterprise engineering and independent product development, I’ve worked at the intersection of three areas:',
        '',
        '1. Applied Cloud AI & Document Intelligence',
        'Designing and shipping practical LLM/NLP workflows—from Azure microservices (.NET Core 6 + React) combining pre-built AI services and domain-adapted NLP models for document summarization, comparison, and Human-in-the-Loop review, to multimodal Gemini OCR and structured-output orchestration on Google Cloud and Firebase.',
        '',
        '2. Enterprise Web & Monorepo Architecture',
        'Building React & TypeScript micro-frontends, standardizing pnpm monorepos, and engineering automated analytical reporting pipelines for Tier-1 energy, rail, and enterprise clients, alongside proprietary TravelTech SaaS platforms.',
        '',
        '3. Privacy-First Mobile & Indie Products',
        `Shipping end-to-end Flutter applications (Android & Wear OS) built on local-first SQLite/Hive storage, strict static analysis, and deterministic domain logic—including Tax Code (live on Google Play: ${taxCodeMetrics}) and AlNetto (live on Google Play).`,
        '',
        'Core Stack:',
        '• Backend & Cloud: C# / .NET, Node.js, Microsoft Azure, Google Cloud Platform (Vertex AI, Cloud Run), Firebase',
        '• Frontend & Mobile: TypeScript, React, Astro, Flutter, Dart, Tailwind CSS',
        '• Certifications: Microsoft Certified Azure AI Engineer (AI-102) & Azure Developer (AZ-204)',
        '',
        'Away from the IDE, I compose and produce progressive metal—bringing the same obsession with structure and precision into both code and music.',
        '',
        `Portfolio, Case Studies & ATS CV: ${resume.basics.url}`,
    ].join('\n');

    const lenAbout = assertLengthLimit('About Section', aboutText, ABOUT_LIMIT);

    const bcSoft = resume.work.find((w) => w.id === 'bc-soft');
    const sogest = resume.work.find((w) => w.id === 'sogest');

    const bcSoftBullets = (bcSoft?.highlights ?? []).map((h) => `- ${h}`).join('\n');
    const sogestBullets = (sogest?.highlights ?? []).map((h) => `- ${h}`).join('\n');

    const indieBullets = resume.projects
        .map((p) => {
            const metricsStr = p.metrics
                ? ` [${p.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}]`
                : '';
            return `- **${p.name} (${p.platform}, ${p.status} ${p.version})**${metricsStr}: ${p.summary}`;
        })
        .join('\n');

    const auditSection = await auditExportPdf(options.exportPath);

    const packMarkdown = [
        '# LinkedIn Audit & Sync Pack — Tommaso Scalici',
        '',
        `Generated from SSOT (\`dist/api/resume.json\`) on ${new Date().toISOString().slice(0, 10)}.`,
        '',
        auditSection,
        '## 1. Headline (Limit: 220 chars)',
        '',
        `### Option A — Recommended (${lenA.toString()} / ${HEADLINE_LIMIT.toString()} chars)`,
        '```text',
        headlineA,
        '```',
        '',
        `### Option B — Product/Architecture Focus (${lenB.toString()} / ${HEADLINE_LIMIT.toString()} chars)`,
        '```text',
        headlineB,
        '```',
        '',
        `## 2. About (${lenAbout.toString()} / ${ABOUT_LIMIT.toString()} chars)`,
        '',
        '```text',
        aboutText,
        '```',
        '',
        '## 3. Experience Sections',
        '',
        `### ${bcSoft?.position ?? 'Full-Stack & Cloud AI Software Engineer'} — ${bcSoft?.company ?? 'BC Soft S.r.l.'} (${bcSoft?.startDate ?? '2021-01'} – ${bcSoft?.endDate ?? 'Present'})`,
        '',
        bcSoftBullets,
        '',
        '### Independent Product Builder — Google Play & Open Source (2023 – Present)',
        '',
        indieBullets,
        '',
        `### ${sogest?.position ?? 'Software Developer'} — ${sogest?.company ?? 'SOGEST S.r.l.'} (${sogest?.startDate ?? '2013-03'} – ${sogest?.endDate ?? '2015-02'})`,
        '',
        sogestBullets,
        '',
        '## 4. Featured Section (Recommended Order)',
        '',
        `1. **Portfolio & ATS CV:** ${resume.basics.url} (and ${resume.basics.url}/cv/)`,
        `2. **Enterprise Cloud AI Case Study:** ${resume.basics.url}/projects/ai-document-intelligence/`,
        `3. **Tax Code by Tommaso Scalici (Google Play):** ${taxCode?.liveUrl ?? 'https://play.google.com/store/apps/details?id=tommasoscalici.taxcode'}`,
        '4. **AlNetto (Google Play & Open Source):** https://play.google.com/store/apps/details?id=dev.tommasoscalici.alnetto (Repo: https://github.com/TommasoScalici/alnetto)',
        '',
        '## 5. Top Skills & Open to Work',
        '',
        '- **Pinned Top Skills:** `TypeScript`, `Cloud Computing`, `Artificial Intelligence (AI)`, `.NET Core`, `React.js`, `Microsoft Azure`, `Google Cloud Platform (GCP)`, `Flutter`, `Software Architecture`',
        '- **Open to Work (Recruiters Only):** `Senior Software Engineer`, `Full Stack Engineer`, `AI Engineer`, `Cloud Engineer`, `Frontend Engineer` (Remote EU)',
        '',
    ].join('\n');

    assertNoLeaks(packMarkdown);

    await mkdir(path.dirname(options.outPath), { recursive: true });
    await writeFile(options.outPath, packMarkdown, 'utf-8');
    console.log(
        `LinkedIn sync pack generated: ${options.outPath} (Headline A: ${lenA.toString()} chars, About: ${lenAbout.toString()} chars)`,
    );
}

main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
