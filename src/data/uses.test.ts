import { describe, expect, it } from 'vitest';

import { usesData } from './uses';

describe('usesData', () => {
    it('contains non-empty primary and secondary categories with valid items', () => {
        const primary = usesData.filter((c) => c.tier === 'primary');
        const secondary = usesData.filter((c) => c.tier === 'secondary');

        expect(primary.length).toBe(2);
        expect(secondary.length).toBeGreaterThan(0);

        for (const category of usesData) {
            expect(category.title).toBeDefined();
            expect(category.items.length).toBeGreaterThan(0);
        }
    });

    it('identifies curator toolkit affiliate tools as sponsored', () => {
        const toolkitCategory = usesData.find(
            (c) =>
                c.tier === 'secondary' &&
                typeof c.title === 'object' &&
                c.title.en.includes('Toolkit'),
        );
        expect(toolkitCategory).toBeDefined();

        for (const item of toolkitCategory?.items ?? []) {
            expect(item.isSponsored).toBe(true);
        }

        const ditto = toolkitCategory?.items.find((i) => i.name === 'Ditto Music');
        expect(ditto?.isSponsored).toBe(true);

        const groover = toolkitCategory?.items.find((i) => i.name === 'Groover');
        expect(groover?.isSponsored).toBe(true);
    });

    it('ensures all items have valid names and URLs start with https://', () => {
        for (const category of usesData) {
            for (const item of category.items) {
                expect(item.name.trim().length).toBeGreaterThan(0);
                if (item.url) {
                    expect(item.url).toMatch(/^https:\/\//);
                }
            }
        }
    });
});
