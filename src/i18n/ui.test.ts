import { describe, expect, it } from 'vitest';

import { defaultLang, languages, ui } from './ui';

describe('i18n UI Configuration', () => {
    it('should have English and Italian languages defined', () => {
        expect(languages).toHaveProperty('en');
        expect(languages).toHaveProperty('it');
    });

    it('should set English as default language', () => {
        expect(defaultLang).toBe('en');
    });

    it('should have matching keys for all languages', () => {
        const enKeys = Object.keys(ui.en).sort();
        const itKeys = Object.keys(ui.it).sort();

        expect(enKeys).toEqual(itKeys);
    });

    it('should keep Card 05 title concise with at most one ampersand', () => {
        for (const locale of ['en', 'it'] as const) {
            const title = ui[locale]['bento.card05Title'];
            const ampersands = title.match(/&/g) ?? [];
            expect(ampersands.length).toBeLessThanOrEqual(1);
        }
    });
});
