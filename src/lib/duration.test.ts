import { describe, expect, it } from 'vitest';

import {
    formatSecondsToMmSs,
    formatTrackDuration,
    getTotalAlbumDuration,
    parseIsoDurationToSeconds,
} from './duration';

describe('duration helpers', () => {
    describe('parseIsoDurationToSeconds', () => {
        it('parses valid ISO 8601 minute/second durations', () => {
            expect(parseIsoDurationToSeconds('PT5M42S')).toBe(342);
            expect(parseIsoDurationToSeconds('PT5M0S')).toBe(300);
            expect(parseIsoDurationToSeconds('PT17M10S')).toBe(1030);
        });

        it('returns 0 for malformed durations', () => {
            expect(parseIsoDurationToSeconds('')).toBe(0);
            expect(parseIsoDurationToSeconds('05:42')).toBe(0);
            expect(parseIsoDurationToSeconds('PT1H2M3S')).toBe(0);
        });
    });

    describe('formatSecondsToMmSs', () => {
        it('formats seconds into m:ss', () => {
            expect(formatSecondsToMmSs(342)).toBe('5:42');
            expect(formatSecondsToMmSs(300)).toBe('5:00');
            expect(formatSecondsToMmSs(1030)).toBe('17:10');
            expect(formatSecondsToMmSs(4284)).toBe('71:24');
        });

        it('returns empty string for zero or negative seconds', () => {
            expect(formatSecondsToMmSs(0)).toBe('');
            expect(formatSecondsToMmSs(-10)).toBe('');
        });
    });

    describe('formatTrackDuration', () => {
        it('formats optional ISO duration strings', () => {
            expect(formatTrackDuration('PT3M50S')).toBe('3:50');
            expect(formatTrackDuration('PT5M8S')).toBe('5:08');
            expect(formatTrackDuration(undefined)).toBe('');
            expect(formatTrackDuration('invalid')).toBe('');
        });
    });

    describe('getTotalAlbumDuration', () => {
        it('sums all valid track durations across an album', () => {
            const tracks = [
                { duration: 'PT5M42S' },
                { duration: 'PT5M8S' },
                { duration: 'PT17M10S' },
            ];
            expect(getTotalAlbumDuration(tracks)).toBe('28:00');
        });

        it('returns empty string when missing or empty', () => {
            expect(getTotalAlbumDuration(undefined)).toBe('');
            expect(getTotalAlbumDuration([])).toBe('');
            expect(getTotalAlbumDuration([{ duration: 'bad' }])).toBe('');
        });
    });
});
