export interface TextSegment {
    readonly text: string;
    readonly highlight: boolean;
}

const REGEX_META_CHARS = /[.*+?^${}()|[\]\\]/g;

function escapeRegex(value: string): string {
    return value.replace(REGEX_META_CHARS, '\\$&');
}

export function splitHighlightedText(input: string, terms: readonly string[]): TextSegment[] {
    const validTerms = terms.map((term) => term.trim()).filter((term) => term.length > 0);
    if (!input || validTerms.length === 0) {
        return input ? [{ text: input, highlight: false }] : [];
    }

    const pattern = new RegExp(`(${validTerms.map(escapeRegex).join('|')})`, 'g');
    const parts = input.split(pattern);
    const termSet = new Set(validTerms);

    return parts
        .filter((part) => part.length > 0)
        .map((part) => ({
            text: part,
            highlight: termSet.has(part),
        }));
}
