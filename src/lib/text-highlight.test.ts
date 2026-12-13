import { describe, expect, it } from 'vitest';

import { splitHighlightedText } from './text-highlight';

describe('splitHighlightedText', () => {
    it('highlights exact terms without regex metacharacter leaks', () => {
        const segments = splitHighlightedText('My first .NET job bought a guitar, not ANET.', [
            '.NET',
        ]);

        expect(segments).toEqual([
            { text: 'My first ', highlight: false },
            { text: '.NET', highlight: true },
            { text: ' job bought a guitar, not ANET.', highlight: false },
        ]);
    });

    it('highlights multiple distinct terms in order', () => {
        const segments = splitHighlightedText(
            'Built in RPG Maker XP while studying Nobuo Uematsu.',
            ['RPG Maker XP', 'Nobuo Uematsu'],
        );

        expect(segments).toEqual([
            { text: 'Built in ', highlight: false },
            { text: 'RPG Maker XP', highlight: true },
            { text: ' while studying ', highlight: false },
            { text: 'Nobuo Uematsu', highlight: true },
            { text: '.', highlight: false },
        ]);
    });

    it('handles empty terms or unmatched text safely', () => {
        expect(splitHighlightedText('Plain text', [])).toEqual([
            { text: 'Plain text', highlight: false },
        ]);
        expect(splitHighlightedText('Plain text', ['Missing'])).toEqual([
            { text: 'Plain text', highlight: false },
        ]);
        expect(splitHighlightedText('', ['.NET'])).toEqual([]);
    });
});
