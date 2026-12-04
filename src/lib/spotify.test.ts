import { describe, expect, it } from 'vitest';

import { DEFAULT_FALLBACK_COVER, getPlaylistCover, PLAYLIST_COVERS } from './spotify';

describe('getPlaylistCover', () => {
    const knownPlaylistIds = [
        '0B9L4giAynskXuohTu4MgI',
        '0yF9pJ62XkAgxDGMlbyenf',
        '32xYNI24QWMWfSgG1xZgjI',
        '7sO9HU4rqRAnF7A15zqc5K',
        '49NveLmBkE159Zt6g0Novv',
    ] as const;

    it('returns the local optimized cover for each curated playlist ID', () => {
        for (const id of knownPlaylistIds) {
            const cover = getPlaylistCover(id);
            expect(cover).toBeDefined();
            expect(cover).toBe(PLAYLIST_COVERS[id]);
            expect(cover).not.toBe(DEFAULT_FALLBACK_COVER);
        }
    });

    it('defines distinct local covers for all 5 curated playlists', () => {
        expect(Object.keys(PLAYLIST_COVERS)).toHaveLength(5);
    });

    it('returns default fallback for unknown playlist IDs', () => {
        expect(getPlaylistCover('unknown-99999999999')).toBe(DEFAULT_FALLBACK_COVER);
    });

    it('returns default fallback when playlistId is empty', () => {
        expect(getPlaylistCover('')).toBe(DEFAULT_FALLBACK_COVER);
    });

    it('returns default fallback for Object prototype property names', () => {
        expect(getPlaylistCover('toString')).toBe(DEFAULT_FALLBACK_COVER);
    });
});
