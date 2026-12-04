import type { ImageMetadata } from 'astro';

import animeJrpgBossBattlesCover from '../assets/playlist_covers/anime-jrpg-boss-battles.webp';
import codingLofiCover from '../assets/playlist_covers/coding-lofi.webp';
import heavyRiffsCover from '../assets/playlist_covers/heavy-riffs.webp';
import instrumentalProgCover from '../assets/playlist_covers/instrumental-prog.webp';
import progOdysseyCover from '../assets/playlist_covers/prog-odyssey.webp';
import fallbackCover from '../assets/playlist-fallback.webp';

/**
 * Local optimized playlist cover artwork keyed by Spotify playlist ID.
 */
export const PLAYLIST_COVERS: Readonly<Record<string, ImageMetadata | undefined>> = {
    // Anime & JRPG Boss Battles
    '0B9L4giAynskXuohTu4MgI': animeJrpgBossBattlesCover,
    // Coding Lofi
    '0yF9pJ62XkAgxDGMlbyenf': codingLofiCover,
    // Instrumental Prog
    '32xYNI24QWMWfSgG1xZgjI': instrumentalProgCover,
    // Prog Odyssey
    '7sO9HU4rqRAnF7A15zqc5K': progOdysseyCover,
    // Heavy Riffs
    '49NveLmBkE159Zt6g0Novv': heavyRiffsCover,
};

export const DEFAULT_FALLBACK_COVER: ImageMetadata = fallbackCover;

/**
 * Resolves the local optimized cover artwork for a curated Spotify playlist.
 *
 * @param playlistId - Spotify playlist ID.
 * @returns The matching local cover asset or the default fallback artwork.
 */
export function getPlaylistCover(playlistId: string): ImageMetadata {
    if (!playlistId || !Object.hasOwn(PLAYLIST_COVERS, playlistId)) {
        return DEFAULT_FALLBACK_COVER;
    }

    return PLAYLIST_COVERS[playlistId] ?? DEFAULT_FALLBACK_COVER;
}
