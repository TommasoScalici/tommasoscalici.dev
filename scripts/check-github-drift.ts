import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

interface DriftCheckItem {
    readonly id: string;
    readonly label: string;
    readonly passed: boolean;
    readonly detail: string;
}

interface CliOptions {
    readonly filePath?: string;
    readonly url: string;
    readonly strict: boolean;
}

interface ResumeCertification {
    readonly credentialId?: string;
}

interface ResumePayload {
    readonly basics: {
        readonly label: string;
    };
    readonly projects: readonly {
        readonly id: string;
        readonly metrics?: readonly { readonly value: string }[];
    }[];
    readonly certificates: readonly ResumeCertification[];
}

const DEFAULT_PROFILE_README_URL =
    'https://raw.githubusercontent.com/TommasoScalici/TommasoScalici/master/README.md';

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
    let filePath: string | undefined;
    let url = DEFAULT_PROFILE_README_URL;
    let strict = false;

    for (const arg of argv) {
        if (arg.startsWith('--file=')) {
            filePath = path.resolve(arg.slice('--file='.length));
        } else if (arg.startsWith('--url=')) {
            url = arg.slice('--url='.length);
        } else if (arg === '--strict') {
            strict = true;
        }
    }

    return { filePath, url, strict };
}

async function loadTargetMarkdown(options: CliOptions): Promise<string> {
    if (options.filePath) {
        return readFile(options.filePath, 'utf-8');
    }

    const response = await fetch(options.url);
    if (!response.ok) {
        throw new Error(
            `Failed to fetch ${options.url}: HTTP ${response.status.toString()} ${response.statusText}`,
        );
    }
    return response.text();
}

async function main(): Promise<void> {
    const options = parseCliArgs(process.argv.slice(2));
    const resumePath = path.resolve('dist', 'api', 'resume.json');

    if (!existsSync(resumePath)) {
        throw new Error(`Missing ${resumePath}. Run "npm run build" first.`);
    }

    const resume = JSON.parse(await readFile(resumePath, 'utf-8')) as ResumePayload;
    const caseStudiesDir = path.resolve('src', 'content', 'case-studies');
    const caseStudySlugs = (await readdir(caseStudiesDir))
        .filter((name) => name.endsWith('.json'))
        .map((name) => name.replace(/\.json$/, ''))
        .sort();

    const targetMarkdown = await loadTargetMarkdown(options);
    const lower = targetMarkdown.toLowerCase();

    const checks: DriftCheckItem[] = [];

    checks.push({
        id: 'target-role',
        label: `Target role positioning (${resume.basics.label})`,
        passed: lower.includes(resume.basics.label.toLowerCase()),
        detail: lower.includes(resume.basics.label.toLowerCase())
            ? 'Present in profile README'
            : `Missing "${resume.basics.label}" (legacy title still used)`,
    });

    checks.push({
        id: 'cv-route',
        label: 'Print-ready CV link (/cv/)',
        passed: targetMarkdown.includes('/cv/'),
        detail: targetMarkdown.includes('/cv/')
            ? 'Linked'
            : 'Missing link to https://tommasoscalici.dev/cv/',
    });

    checks.push({
        id: 'resume-api',
        label: 'Resume JSON API (/api/resume.json)',
        passed: targetMarkdown.includes('/api/resume.json') || lower.includes('`resume`'),
        detail:
            targetMarkdown.includes('/api/resume.json') || lower.includes('`resume`')
                ? 'Listed in machine-readable endpoints'
                : 'Missing /api/resume.json in machine-readable endpoints',
    });

    for (const slug of caseStudySlugs) {
        const expectedPath = `/projects/${slug}/`;
        const hasLink = targetMarkdown.includes(expectedPath);
        checks.push({
            id: `case-study-${slug}`,
            label: `Case study link (${expectedPath})`,
            passed: hasLink,
            detail: hasLink
                ? 'Linked'
                : `Missing link to https://tommasoscalici.dev${expectedPath}`,
        });
    }

    for (const cert of resume.certificates) {
        if (!cert.credentialId) continue;
        const idLower = cert.credentialId.toLowerCase();
        const hasCred = lower.includes(idLower);
        checks.push({
            id: `cert-${idLower}`,
            label: `Microsoft Credential ID (${cert.credentialId})`,
            passed: hasCred,
            detail: hasCred ? 'Verified' : `Missing credential ID ${cert.credentialId}`,
        });
    }

    const taxCode = resume.projects.find((p) => p.id === 'tax-code');
    const installsMetric = taxCode?.metrics?.[0]?.value ?? '5,600+';
    const hasMetrics = targetMarkdown.includes(installsMetric) || targetMarkdown.includes('5.6k+');
    checks.push({
        id: 'taxcode-metrics',
        label: `Tax Code organic traction (${installsMetric})`,
        passed: hasMetrics,
        detail: hasMetrics ? 'Present' : `Missing "${installsMetric}" / "5.6k+" traction metric`,
    });

    const leaks = FORBIDDEN_PATTERNS.filter((p) => p.test(targetMarkdown)).map((p) => p.source);
    checks.push({
        id: 'nda-hygiene',
        label: 'NDA & brand-reputation hygiene',
        passed: leaks.length === 0,
        detail: leaks.length === 0 ? 'Clean (0 leaks)' : `Matched forbidden: ${leaks.join(', ')}`,
    });

    const driftItems = checks.filter((c) => !c.passed);

    console.log(`GitHub Profile Drift Check (${options.filePath ?? options.url}):`);
    for (const item of checks) {
        const tag = item.passed ? '[OK]   ' : '[DRIFT]';
        console.log(`${tag} ${item.label} — ${item.detail}`);
    }
    console.log(
        `\nSummary: ${(checks.length - driftItems.length).toString()}/${checks.length.toString()} aligned, ${driftItems.length.toString()} drift item(s).`,
    );

    if (options.strict && driftItems.length > 0) {
        process.exitCode = 1;
    }
}

main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
