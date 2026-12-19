import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

import type { BrandIdentity } from '../data/brand';

export const OG_SSOT_CHUNK_KEY = 'BrandSSOT';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

/**
 * Computes a deterministic SHA-256 hex digest of the canonical Brand SSOT payload.
 */
export function computeBrandSsotHash(brand: BrandIdentity): string {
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

/**
 * Validates the PNG signature and reads width/height from the IHDR chunk.
 */
export function readPngDimensions(buffer: Uint8Array): {
    readonly width: number;
    readonly height: number;
} {
    if (buffer.length < 24) {
        throw new Error(`Invalid PNG: expected at least 24 bytes, got ${String(buffer.length)}.`);
    }
    for (let i = 0; i < PNG_SIGNATURE.length; i++) {
        if (buffer[i] !== PNG_SIGNATURE[i]) {
            throw new Error('Invalid PNG signature.');
        }
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const ihdrType = String.fromCharCode(
        view.getUint8(12),
        view.getUint8(13),
        view.getUint8(14),
        view.getUint8(15),
    );
    if (ihdrType !== 'IHDR') {
        throw new Error(`Expected IHDR chunk at offset 12, found ${ihdrType}.`);
    }
    return {
        width: view.getUint32(16, false),
        height: view.getUint32(20, false),
    };
}

/**
 * Reads a Latin-1 PNG tEXt chunk value matching the given key, if present.
 */
export function readPngTextChunk(buffer: Uint8Array, key: string): string | undefined {
    readPngDimensions(buffer);
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const decoder = new TextDecoder('latin1');
    let offset = 8;

    while (offset + 12 <= buffer.length) {
        const length = view.getUint32(offset, false);
        const type = String.fromCharCode(
            view.getUint8(offset + 4),
            view.getUint8(offset + 5),
            view.getUint8(offset + 6),
            view.getUint8(offset + 7),
        );
        const dataStart = offset + 8;
        const dataEnd = dataStart + length;
        if (dataEnd + 4 > buffer.length) {
            break;
        }
        if (type === 'tEXt') {
            const chunkBytes = buffer.subarray(dataStart, dataEnd);
            const separatorIndex = chunkBytes.indexOf(0);
            if (separatorIndex !== -1) {
                const chunkKey = decoder.decode(chunkBytes.subarray(0, separatorIndex));
                if (chunkKey === key) {
                    return decoder.decode(chunkBytes.subarray(separatorIndex + 1));
                }
            }
        }
        if (type === 'IEND') {
            break;
        }
        offset = dataEnd + 4;
    }

    return undefined;
}

/**
 * Appends a content-hash query parameter (?v=<8-char-hex>) to /og-image.png for cache-busting.
 */
export function getVersionedOgImagePath(
    imagePath: string,
    publicDir: string = path.resolve(process.cwd(), 'public'),
): string {
    if (imagePath !== '/og-image.png') {
        return imagePath;
    }
    const ogFilePath = path.join(publicDir, 'og-image.png');
    if (!existsSync(ogFilePath)) {
        return imagePath;
    }
    const hash = createHash('sha256').update(readFileSync(ogFilePath)).digest('hex').slice(0, 8);
    return `/og-image.png?v=${hash}`;
}
