export interface SearchableCommand {
    readonly id: string;
    readonly title: string;
    readonly subtitle?: string;
    readonly keywords: readonly string[];
    readonly hiddenUntilMatch?: boolean;
}

/**
 * Checks whether a command item matches a user search query across title, subtitle, and keywords.
 */
export function matchesCommandQuery(item: SearchableCommand, rawQuery: string): boolean {
    const normalized = rawQuery.trim().toLowerCase();

    if (normalized === '') {
        return item.hiddenUntilMatch !== true;
    }

    const haystack = [item.title, item.subtitle ?? '', ...item.keywords].join(' ').toLowerCase();
    const tokens = normalized.split(/\s+/).filter(Boolean);

    return tokens.every((token) => haystack.includes(token));
}

/**
 * Computes the next active command index when navigating with Up/Down arrow keys.
 */
export function getNextActiveIndex(currentIndex: number, delta: 1 | -1, total: number): number {
    if (total <= 0) {
        return -1;
    }

    if (currentIndex < 0 || currentIndex >= total) {
        return delta === 1 ? 0 : total - 1;
    }

    return (currentIndex + delta + total) % total;
}
