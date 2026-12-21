import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';

import { chromium } from 'playwright-core';
import { extractText } from 'unpdf';

interface PrivateContactConfig {
    readonly phone?: string;
    readonly locationLine?: string;
}

interface CvOverrideConfig {
    readonly summary?: string;
    readonly locationLine?: string;
    readonly selectedBulletIds?: readonly string[];
}

interface CliOptions {
    readonly lang: 'en' | 'it';
    readonly outPath: string;
    readonly overridePath?: string;
    readonly usePrivate: boolean;
}

const MIME_TYPES: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ico': 'image/x-icon',
};

function parseCliArgs(argv: readonly string[]): CliOptions {
    let lang: 'en' | 'it' = 'en';
    let outPath = path.resolve('.career-private', 'Tommaso_Scalici_CV_Master.pdf');
    let overridePath: string | undefined;
    let usePrivate = true;

    for (const arg of argv) {
        if (arg.startsWith('--lang=')) {
            const value = arg.slice('--lang='.length);
            if (value === 'en' || value === 'it') {
                lang = value;
            } else {
                throw new Error(`Unsupported --lang value: ${value}. Expected 'en' or 'it'.`);
            }
        } else if (arg.startsWith('--out=')) {
            outPath = path.resolve(arg.slice('--out='.length));
        } else if (arg.startsWith('--override=')) {
            overridePath = path.resolve(arg.slice('--override='.length));
        } else if (arg === '--no-private') {
            usePrivate = false;
        }
    }

    return { lang, outPath, overridePath, usePrivate };
}

function resolveBrowserExecutable(): string {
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
    ].filter((entry): entry is string => typeof entry === 'string' && entry.length > 0);

    for (const candidate of candidates) {
        if (existsSync(candidate)) {
            return candidate;
        }
    }

    throw new Error(
        'No Chromium/Chrome/Edge executable found. Set CHROME_PATH environment variable.',
    );
}

async function readJsonFile<T>(filePath: string): Promise<T> {
    const raw = await readFile(filePath, 'utf-8');
    return JSON.parse(raw) as T;
}

function startStaticServer(distDir: string): Promise<{ server: http.Server; baseUrl: string }> {
    return new Promise((resolve, reject) => {
        const server = http.createServer((req, res) => {
            const urlPath = (req.url ?? '/').split('?')[0] ?? '/';
            const safeRelative = path
                .normalize(decodeURIComponent(urlPath))
                .replace(/^(\.\.(\/|\\|$))+/, '');
            let filePath = path.join(distDir, safeRelative);

            if (urlPath.endsWith('/') || !path.extname(filePath)) {
                filePath = path.join(filePath, 'index.html');
            }

            readFile(filePath)
                .then((data) => {
                    const ext = path.extname(filePath).toLowerCase();
                    res.writeHead(200, {
                        'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
                    });
                    res.end(data);
                })
                .catch(() => {
                    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                    res.end('Not found');
                });
        });

        server.on('error', reject);
        server.listen(0, '127.0.0.1', () => {
            const address = server.address() as AddressInfo | null;
            if (!address) {
                reject(new Error('Failed to bind ephemeral HTTP server.'));
                return;
            }
            resolve({ server, baseUrl: `http://127.0.0.1:${address.port.toString()}` });
        });
    });
}

async function verifyAtsPdf(pdfPath: string): Promise<{ pages: number; chars: number }> {
    const buffer = await readFile(pdfPath);
    const { totalPages, text } = await extractText(new Uint8Array(buffer), { mergePages: true });
    const normalized = text.replace(/\s+/g, ' ').trim();

    if (normalized.length < 1500) {
        throw new Error(
            `ATS text extraction check failed: extracted only ${normalized.length.toString()} chars.`,
        );
    }

    const requiredMarkers = [
        'TOMMASO SCALICI',
        'Senior Full-Stack & Cloud AI Engineer',
        'BC Soft S.r.l.',
        'Azure AI Engineer',
        'AlNetto',
        'Tax Code',
        'Smart Spotify Playlist Curator',
    ];

    for (const marker of requiredMarkers) {
        if (!normalized.includes(marker)) {
            throw new Error(`ATS verification failed: missing required text "${marker}".`);
        }
    }

    const forbiddenPatterns = [
        /\bStayAdvisor\b/i,
        /\bRoomLake\b/i,
        /\bItalgas\b/i,
        /\bSNAM\b/i,
        /\bItalferr\b/i,
        /\bSharePoint\b/i,
        /\bGEAP\b/i,
    ];

    for (const pattern of forbiddenPatterns) {
        if (pattern.test(normalized)) {
            throw new Error(
                `ATS NDA/hygiene check failed: matched forbidden pattern ${pattern.source}.`,
            );
        }
    }

    return { pages: totalPages, chars: normalized.length };
}

async function main(): Promise<void> {
    const options = parseCliArgs(process.argv.slice(2));
    const distDir = path.resolve('dist');
    const cvEntryHtml = path.join(
        distDir,
        options.lang === 'it' ? path.join('it', 'cv', 'index.html') : path.join('cv', 'index.html'),
    );

    if (!existsSync(cvEntryHtml)) {
        throw new Error(`Missing built CV page at ${cvEntryHtml}. Run "npm run build" first.`);
    }

    let privateContact: PrivateContactConfig | null = null;
    const privateContactPath = path.resolve('.career-private', 'contact.json');
    if (options.usePrivate && existsSync(privateContactPath)) {
        privateContact = await readJsonFile<PrivateContactConfig>(privateContactPath);
    }

    let overrideConfig: CvOverrideConfig | null = null;
    if (options.overridePath) {
        overrideConfig = await readJsonFile<CvOverrideConfig>(options.overridePath);
    }

    const executablePath = resolveBrowserExecutable();
    const { server, baseUrl } = await startStaticServer(distDir);
    const browser = await chromium.launch({ executablePath, headless: true });

    try {
        const page = await browser.newPage({ viewport: { width: 1240, height: 1754 } });
        const targetUrl = `${baseUrl}${options.lang === 'it' ? '/it/cv/' : '/cv/'}`;
        await page.goto(targetUrl, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);

        await page.evaluate(
            ({
                contact,
                override,
            }: {
                contact: PrivateContactConfig | null;
                override: CvOverrideConfig | null;
            }) => {
                const phone = contact?.phone?.trim();
                if (phone) {
                    const phoneEl = document.querySelector('[data-cv-phone]');
                    const sepEl = document.querySelector('[data-cv-phone-sep]');
                    if (phoneEl) {
                        phoneEl.textContent = phone;
                        phoneEl.classList.remove('hidden');
                    }
                    if (sepEl) {
                        sepEl.classList.remove('hidden');
                    }
                }

                const locationOverride =
                    override?.locationLine?.trim() ?? contact?.locationLine?.trim();
                if (locationOverride) {
                    const locEl = document.querySelector('[data-cv-location]');
                    if (locEl) {
                        locEl.textContent = locationOverride;
                    }
                }

                if (override?.summary?.trim()) {
                    const summaryEl = document.querySelector('[data-cv-summary]');
                    if (summaryEl) {
                        summaryEl.textContent = override.summary.trim();
                    }
                }

                if (override?.selectedBulletIds && override.selectedBulletIds.length > 0) {
                    const orderMap = new Map(
                        override.selectedBulletIds.map((id, index) => [id, index]),
                    );
                    const bullets = Array.from(
                        document.querySelectorAll<HTMLLIElement>('[data-bullet-id]'),
                    );
                    const parentLists = new Set<HTMLUListElement>();

                    for (const bullet of bullets) {
                        const id = bullet.getAttribute('data-bullet-id') ?? '';
                        if (!orderMap.has(id)) {
                            bullet.remove();
                        } else if (bullet.parentElement instanceof HTMLUListElement) {
                            parentLists.add(bullet.parentElement);
                        }
                    }

                    for (const list of parentLists) {
                        const items = Array.from(list.children).filter(
                            (child): child is HTMLLIElement =>
                                child instanceof HTMLLIElement &&
                                child.hasAttribute('data-bullet-id'),
                        );
                        items.sort((a, b) => {
                            const orderA =
                                orderMap.get(a.getAttribute('data-bullet-id') ?? '') ??
                                Number.MAX_SAFE_INTEGER;
                            const orderB =
                                orderMap.get(b.getAttribute('data-bullet-id') ?? '') ??
                                Number.MAX_SAFE_INTEGER;
                            return orderA - orderB;
                        });
                        for (const item of items) {
                            list.append(item);
                        }
                    }
                }
            },
            { contact: privateContact, override: overrideConfig },
        );

        await page.emulateMedia({ media: 'print' });
        await mkdir(path.dirname(options.outPath), { recursive: true });
        await page.pdf({
            path: options.outPath,
            format: 'A4',
            printBackground: false,
            preferCSSPageSize: true,
        });
    } finally {
        await browser.close();
        server.close();
    }

    const stats = await verifyAtsPdf(options.outPath);
    console.log(
        `ATS CV PDF built successfully: ${options.outPath} (${stats.pages.toString()} page(s), ${stats.chars.toString()} extracted chars)`,
    );
}

main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
