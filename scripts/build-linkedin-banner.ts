import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

interface BrandLogo {
    readonly viewBox: string;
    readonly paths: readonly string[];
}

interface BrandIdentity {
    readonly name: string;
    readonly primaryRole: string;
    readonly stackLine: string;
    readonly domain: string;
    readonly logo: BrandLogo;
}

const BANNER_WIDTH = 1584;
const BANNER_HEIGHT = 396;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

function isStringArray(value: unknown): value is readonly string[] {
    return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
}

function parseBrandJson(raw: string): BrandIdentity {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
        throw new Error('src/data/brand.json must be a JSON object.');
    }
    const { name, primaryRole, stackLine, domain, logo } = parsed;
    if (
        typeof name !== 'string' ||
        typeof primaryRole !== 'string' ||
        typeof stackLine !== 'string' ||
        typeof domain !== 'string' ||
        !isRecord(logo)
    ) {
        throw new Error('src/data/brand.json is missing required string/logo fields.');
    }
    const { viewBox, paths } = logo;
    if (typeof viewBox !== 'string' || !isStringArray(paths) || paths.length === 0) {
        throw new Error('src/data/brand.json logo must define viewBox and non-empty paths.');
    }
    return {
        name,
        primaryRole,
        stackLine,
        domain,
        logo: { viewBox, paths },
    };
}

function escapeHtml(text: string): string {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

function findBrowserExecutable(): string {
    const candidates = [
        process.env.CHROME_PATH,
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ];
    for (const candidate of candidates) {
        if (candidate && existsSync(candidate)) {
            return candidate;
        }
    }
    throw new Error(
        'No Chrome or Edge executable found. Set CHROME_PATH to generate linkedin-banner.png.',
    );
}

function assertPngDimensions(buffer: Buffer, expectedWidth: number, expectedHeight: number): void {
    if (buffer.length < 24) {
        throw new Error(`Invalid PNG output: ${String(buffer.length)} bytes.`);
    }
    for (let i = 0; i < PNG_SIGNATURE.length; i++) {
        if (buffer[i] !== PNG_SIGNATURE[i]) {
            throw new Error('Generated screenshot is not a valid PNG.');
        }
    }
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    if (width !== expectedWidth || height !== expectedHeight) {
        throw new Error(
            `Expected ${String(expectedWidth)}x${String(expectedHeight)} PNG, got ${String(width)}x${String(height)}.`,
        );
    }
}

function buildBannerHtml(brand: BrandIdentity, rootDir: string): string {
    const interPath = path.join(
        rootDir,
        'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
    );
    const monoPath = path.join(
        rootDir,
        'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
    );
    const interBase64 = readFileSync(interPath).toString('base64');
    const monoBase64 = readFileSync(monoPath).toString('base64');

    const svgPaths = brand.logo.paths.map((d) => `<path d="${escapeHtml(d)}" />`).join('');

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
    @font-face {
        font-family: 'InterVar';
        src: url('data:font/woff2;base64,${interBase64}') format('woff2');
        font-weight: 100 900;
        font-style: normal;
    }
    @font-face {
        font-family: 'JetBrainsMonoVar';
        src: url('data:font/woff2;base64,${monoBase64}') format('woff2');
        font-weight: 100 800;
        font-style: normal;
    }
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }
    html, body {
        width: ${String(BANNER_WIDTH)}px;
        height: ${String(BANNER_HEIGHT)}px;
        overflow: hidden;
        background: #08090c;
        color: #f4f4f6;
        font-family: 'InterVar', system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
    }
    .canvas {
        position: relative;
        width: 100%;
        height: 100%;
        background:
            radial-gradient(circle at 14% 24%, rgba(56, 189, 248, 0.14) 0%, transparent 42%),
            radial-gradient(circle at 88% 82%, rgba(244, 63, 94, 0.12) 0%, transparent 44%),
            linear-gradient(135deg, #090c12 0%, #08090c 54%, #0c0a10 100%);
    }
    .chevron {
        position: absolute;
        inset: 0;
        pointer-events: none;
    }
    .frame {
        position: absolute;
        inset: 14px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        pointer-events: none;
    }
    .safe-lockup {
        position: absolute;
        left: 560px;
        right: 90px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 36px;
    }
    .logo-wrap {
        width: 88px;
        height: 88px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 18px rgba(56, 189, 248, 0.24));
    }
    .logo-svg {
        width: 88px;
        height: 88px;
        color: #f8fafc;
    }
    .divider {
        width: 1px;
        height: 124px;
        flex-shrink: 0;
        background: linear-gradient(
            to bottom,
            rgba(56, 189, 248, 0) 0%,
            rgba(56, 189, 248, 0.45) 50%,
            rgba(56, 189, 248, 0) 100%
        );
    }
    .copy {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
    }
    .role {
        font-size: 38px;
        font-weight: 800;
        letter-spacing: -0.015em;
        line-height: 1.15;
        color: #f8fafc;
        margin-bottom: 10px;
    }
    .stack {
        font-family: 'JetBrainsMonoVar', monospace;
        font-size: 19px;
        font-weight: 500;
        letter-spacing: 0.02em;
        line-height: 1.35;
        color: #38bdf8;
    }
    .pill {
        margin-top: 18px;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 9px 20px;
        border-radius: 9999px;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    .dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.85);
    }
    .domain {
        font-family: 'JetBrainsMonoVar', monospace;
        font-size: 16px;
        font-weight: 500;
        letter-spacing: 0.03em;
        color: #e2e8f0;
    }
</style>
</head>
<body>
    <div class="canvas">
        <svg class="chevron" viewBox="0 0 1584 396" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="bannerDiag" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.06" />
                    <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.18" />
                    <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.06" />
                </linearGradient>
            </defs>
            <path d="M 160 0 H 270 L 468 198 L 270 396 H 160 L 358 198 Z" fill="rgba(255,255,255,0.018)" />
            <path d="M 270 0 L 468 198 L 270 396" stroke="url(#bannerDiag)" stroke-width="1.5" fill="none" />
        </svg>
        <div class="frame"></div>
        <div class="safe-lockup">
            <div class="logo-wrap">
                <svg class="logo-svg" viewBox="${escapeHtml(brand.logo.viewBox)}" fill="currentColor" aria-hidden="true">
                    ${svgPaths}
                </svg>
            </div>
            <div class="divider"></div>
            <div class="copy">
                <p class="role">${escapeHtml(brand.primaryRole)}</p>
                <p class="stack">${escapeHtml(brand.stackLine)}</p>
                <div class="pill">
                    <span class="dot"></span>
                    <span class="domain">${escapeHtml(brand.domain)}</span>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`;
}

function main(): void {
    const rootDir = process.cwd();
    const brandPath = path.join(rootDir, 'src', 'data', 'brand.json');
    const outDir = path.join(rootDir, '.career-private');
    const outPath = path.join(outDir, 'linkedin-banner.png');

    mkdirSync(outDir, { recursive: true });
    const brand = parseBrandJson(readFileSync(brandPath, 'utf8'));
    const browserPath = findBrowserExecutable();

    const tempDir = mkdtempSync(path.join(os.tmpdir(), 'linkedin-banner-'));
    const htmlPath = path.join(tempDir, 'banner.html');
    const rawPngPath = path.join(tempDir, 'banner-raw.png');
    const userDataDir = path.join(tempDir, 'chrome-profile');

    try {
        writeFileSync(htmlPath, buildBannerHtml(brand, rootDir), 'utf8');

        execFileSync(
            browserPath,
            [
                '--headless=new',
                '--disable-gpu',
                '--no-first-run',
                '--no-default-browser-check',
                '--hide-scrollbars',
                '--force-device-scale-factor=1',
                `--window-size=${String(BANNER_WIDTH)},${String(BANNER_HEIGHT)}`,
                `--user-data-dir=${userDataDir}`,
                `--screenshot=${rawPngPath}`,
                pathToFileURL(htmlPath).toString(),
            ],
            { stdio: 'pipe' },
        );

        const rawPng = readFileSync(rawPngPath);
        assertPngDimensions(rawPng, BANNER_WIDTH, BANNER_HEIGHT);
        writeFileSync(outPath, rawPng);

        console.log(
            `Generated ${path.relative(rootDir, outPath)} (${String(BANNER_WIDTH)}x${String(BANNER_HEIGHT)})`,
        );
    } finally {
        rmSync(tempDir, { recursive: true, force: true });
    }
}

main();
