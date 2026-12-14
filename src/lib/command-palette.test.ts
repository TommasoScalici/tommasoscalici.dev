import { describe, expect, it } from 'vitest';

import { getNextActiveIndex, matchesCommandQuery, type SearchableCommand } from './command-palette';

const regularCommand: SearchableCommand = {
    id: 'taxcode',
    title: 'Tax Code',
    subtitle: 'Android & Wear OS utility',
    keywords: ['codice fiscale', 'flutter', 'ocr', 'gemini'],
};

const easterEggCommand: SearchableCommand = {
    id: 'easter-404',
    title: '404/16 — Segmentation Fault (#100021)',
    subtitle: 'Track #100021 · Random Access Thoughts',
    keywords: ['404', 'segmentation', 'fault', '#100021', 'random access thoughts'],
    hiddenUntilMatch: true,
};

describe('matchesCommandQuery', () => {
    it('shows regular commands and hides easter eggs on empty query', () => {
        expect(matchesCommandQuery(regularCommand, '')).toBe(true);
        expect(matchesCommandQuery(regularCommand, '   ')).toBe(true);
        expect(matchesCommandQuery(easterEggCommand, '')).toBe(false);
    });

    it('matches across title, subtitle, and keywords with multi-token queries', () => {
        expect(matchesCommandQuery(regularCommand, 'tax')).toBe(true);
        expect(matchesCommandQuery(regularCommand, 'wear os')).toBe(true);
        expect(matchesCommandQuery(regularCommand, 'flutter gemini')).toBe(true);
        expect(matchesCommandQuery(regularCommand, 'flutter react')).toBe(false);
    });

    it('reveals easter egg when matching 404, segmentation, or #100021', () => {
        expect(matchesCommandQuery(easterEggCommand, '404')).toBe(true);
        expect(matchesCommandQuery(easterEggCommand, 'segmentation')).toBe(true);
        expect(matchesCommandQuery(easterEggCommand, '#100021')).toBe(true);
    });
});

describe('getNextActiveIndex', () => {
    it('returns -1 when there are no visible items', () => {
        expect(getNextActiveIndex(0, 1, 0)).toBe(-1);
        expect(getNextActiveIndex(-1, -1, 0)).toBe(-1);
    });

    it('initializes from -1 and wraps modulo total', () => {
        expect(getNextActiveIndex(-1, 1, 4)).toBe(0);
        expect(getNextActiveIndex(-1, -1, 4)).toBe(3);
        expect(getNextActiveIndex(3, 1, 4)).toBe(0);
        expect(getNextActiveIndex(0, -1, 4)).toBe(3);
        expect(getNextActiveIndex(1, 1, 4)).toBe(2);
    });
});
