import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const OG_SSOT_CHUNK_KEY = 'BrandSSOT';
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

function computeBrandSsotHash(brand: BrandIdentity): string {
    const canonicalPayload = JSON.stringify({
        name: brand.name,
        primaryRole: brand.primaryRole,
        stackLine: brand.stackLine,
        domain: brand.domain,
        logo: {
            viewBox: brand.logo.viewBox,
            paths: [...brand.logo.paths],
        },
    });
    return createHash('sha256').update(canonicalPayload, 'utf8').digest('hex').slice(0, 16);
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
        'No Chrome or Edge executable found. Set CHROME_PATH to generate og-image.png.',
    );
}

function buildCrc32Table(): Uint32Array {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        table[n] = c >>> 0;
    }
    return table;
}

const CRC32_TABLE = buildCrc32Table();

function crc32(bytes: Uint8Array): number {
    let c = 0xffffffff;
    for (const byte of bytes) {
        const index = (c ^ byte) & 0xff;
        const entry = CRC32_TABLE[index] ?? 0;
        c = entry ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
}

function createTextChunk(key: string, value: string): Buffer {
    const keyBytes = Buffer.from(key, 'latin1');
    const valueBytes = Buffer.from(value, 'latin1');
    const typeBytes = Buffer.from('tEXt', 'ascii');
    const data = Buffer.concat([keyBytes, Buffer.from([0]), valueBytes]);
    const lengthBytes = Buffer.alloc(4);
    lengthBytes.writeUInt32BE(data.length, 0);

    const crcInput = Buffer.concat([typeBytes, data]);
    const crcBytes = Buffer.alloc(4);
    crcBytes.writeUInt32BE(crc32(crcInput), 0);

    return Buffer.concat([lengthBytes, typeBytes, data, crcBytes]);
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

function injectPngTextChunkBeforeIend(buffer: Buffer, key: string, value: string): Buffer {
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let offset = 8;

    while (offset + 12 <= buffer.length) {
        const length = view.getUint32(offset, false);
        const type = buffer.toString('ascii', offset + 4, offset + 8);
        if (type === 'IEND') {
            const textChunk = createTextChunk(key, value);
            return Buffer.concat([buffer.subarray(0, offset), textChunk, buffer.subarray(offset)]);
        }
        offset += 12 + length;
    }
    throw new Error('PNG missing IEND chunk.');
}

function buildOgHtml(brand: BrandIdentity, rootDir: string): string {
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
        width: ${String(OG_WIDTH)}px;
        height: ${String(OG_HEIGHT)}px;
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
        display: flex;
        align-items: center;
        justify-content: center;
        background:
            radial-gradient(circle at 18% 20%, rgba(56, 189, 248, 0.14) 0%, transparent 48%),
            radial-gradient(circle at 86% 84%, rgba(244, 63, 94, 0.12) 0%, transparent 46%),
            linear-gradient(135deg, #090c12 0%, #08090c 52%, #0c0a10 100%);
    }
    .chevron {
        position: absolute;
        inset: 0;
        pointer-events: none;
    }
    .frame {
        position: absolute;
        inset: 18px;
        border-radius: 14px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        pointer-events: none;
    }
    .safe-zone {
        position: relative;
        z-index: 2;
        width: 820px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }
    .logo-wrap {
        width: 96px;
        height: 96px;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 18px rgba(56, 189, 248, 0.22));
    }
    .logo-svg {
        width: 92px;
        height: 92px;
        color: #f8fafc;
    }
    .title {
        font-size: 54px;
        font-weight: 800;
        letter-spacing: 0.04em;
        line-height: 1.08;
        color: #f8fafc;
        margin-bottom: 14px;
    }
    .role {
        font-size: 27px;
        font-weight: 600;
        letter-spacing: -0.01em;
        line-height: 1.25;
        color: #38bdf8;
        margin-bottom: 10px;
    }
    .stack {
        font-family: 'JetBrainsMonoVar', monospace;
        font-size: 18px;
        font-weight: 500;
        letter-spacing: 0.02em;
        line-height: 1.35;
        color: #cbd5e1;
        margin-bottom: 28px;
    }
    .pill {
        display: inline-flex;
        align-items: center;
        gap: 11px;
        padding: 11px 24px;
        border-radius: 9999px;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    .dot {
        width: 9px;
        height: 9px;
        border-radius: 9999px;
        background: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.8);
    }
    .domain {
        font-family: 'JetBrainsMonoVar', monospace;
        font-size: 18px;
        font-weight: 500;
        letter-spacing: 0.03em;
        color: #e2e8f0;
    }
</style>
</head>
<body>
    <div class="canvas">
        <svg class="chevron" viewBox="0 0 1200 630" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="diagGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.06" />
                    <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.16" />
                    <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.05" />
                </linearGradient>
            </defs>
            <path d="M 320 0 H 430 L 745 315 L 430 630 H 320 L 635 315 Z" fill="rgba(255,255,255,0.018)" />
            <path d="M 430 0 L 745 315 L 430 630" stroke="url(#diagGlow)" stroke-width="1.5" fill="none" />
        </svg>
        <div class="frame"></div>
        <div class="safe-zone">
            <div class="logo-wrap">
                <svg class="logo-svg" viewBox="${escapeHtml(brand.logo.viewBox)}" fill="currentColor" aria-hidden="true">
                    ${svgPaths}
                </svg>
            </div>
            <h1 class="title">${escapeHtml(brand.name.toUpperCase())}</h1>
            <p class="role">${escapeHtml(brand.primaryRole)}</p>
            <p class="stack">${escapeHtml(brand.stackLine)}</p>
            <div class="pill">
                <span class="dot"></span>
                <span class="domain">${escapeHtml(brand.domain)}</span>
            </div>
        </div>
    </div>
</body>
</html>`;
}

function main(): void {
    const rootDir = process.cwd();
    const brandPath = path.join(rootDir, 'src', 'data', 'brand.json');
    const outPath = path.join(rootDir, 'public', 'og-image.png');

    const brand = parseBrandJson(readFileSync(brandPath, 'utf8'));
    const ssotHash = computeBrandSsotHash(brand);
    const browserPath = findBrowserExecutable();

    const tempDir = mkdtempSync(path.join(os.tmpdir(), 'og-build-'));
    const htmlPath = path.join(tempDir, 'og.html');
    const rawPngPath = path.join(tempDir, 'og-raw.png');
    const userDataDir = path.join(tempDir, 'chrome-profile');

    try {
        writeFileSync(htmlPath, buildOgHtml(brand, rootDir), 'utf8');

        execFileSync(
            browserPath,
            [
                '--headless=new',
                '--disable-gpu',
                '--no-first-run',
                '--no-default-browser-check',
                '--hide-scrollbars',
                '--force-device-scale-factor=1',
                `--window-size=${String(OG_WIDTH)},${String(OG_HEIGHT)}`,
                `--user-data-dir=${userDataDir}`,
                `--screenshot=${rawPngPath}`,
                pathToFileURL(htmlPath).toString(),
            ],
            { stdio: 'pipe' },
        );

        const rawPng = readFileSync(rawPngPath);
        assertPngDimensions(rawPng, OG_WIDTH, OG_HEIGHT);

        const taggedPng = injectPngTextChunkBeforeIend(rawPng, OG_SSOT_CHUNK_KEY, ssotHash);
        writeFileSync(outPath, taggedPng);

        console.log(
            `Generated ${path.relative(rootDir, outPath)} (${String(OG_WIDTH)}x${String(OG_HEIGHT)}, ${OG_SSOT_CHUNK_KEY}=${ssotHash})`,
        );
    } finally {
        rmSync(tempDir, { recursive: true, force: true });
    }
}

main();
