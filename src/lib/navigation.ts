import { defaultLang } from '../i18n/ui';

export type NavKey = 'home' | 'projects' | 'music' | 'about' | 'uses';
export type NavAccent = 'primary' | 'secondary';

export interface NavItem {
    readonly key: NavKey;
    readonly label: string;
    readonly href: string;
    readonly icon: string;
    readonly accent: NavAccent;
}

/**
 * Resolves the active navigation key from a localized or unlocalized pathname.
 */
export function getActiveNavKey(pathname: string): NavKey | null {
    const withoutItPrefix = pathname.replace(/^\/it(?=\/|$)/, '');
    const trimmed = withoutItPrefix.replace(/^\/+|\/+$/g, '');

    if (trimmed === '') {
        return 'home';
    }

    const firstSegment = trimmed.split('/')[0];

    switch (firstSegment) {
        case 'projects':
        case 'apps':
            return 'projects';
        case 'music':
            return 'music';
        case 'about':
            return 'about';
        case 'uses':
            return 'uses';
        default:
            return null;
    }
}

/**
 * Builds the 4 primary desktop pill navigation items for the active locale.
 */
export function getPrimaryNavItems(
    lang: string,
    t: Record<string, string>,
    isHome: boolean,
): readonly NavItem[] {
    const prefix = lang === defaultLang ? '' : `/${lang}`;
    const homeLink = prefix === '' ? '/' : `${prefix}/`;
    const anchorPrefix = isHome ? '' : homeLink;

    return [
        {
            key: 'projects',
            label: t['nav.projects'] ?? 'Projects',
            href: `${anchorPrefix}#projects`,
            icon: 'lucide:layers',
            accent: 'primary',
        },
        {
            key: 'music',
            label: t['nav.music'] ?? 'Music',
            href: `${anchorPrefix}#music`,
            icon: 'lucide:disc-3',
            accent: 'secondary',
        },
        {
            key: 'about',
            label: t['nav.about'] ?? 'About',
            href: `${anchorPrefix}#about`,
            icon: 'lucide:user',
            accent: 'primary',
        },
        {
            key: 'uses',
            label: t['nav.uses'] ?? 'Uses',
            href: `${prefix}/uses/`,
            icon: 'lucide:cpu',
            accent: 'primary',
        },
    ];
}

/**
 * Builds the 4 direct route slots for the mobile bottom navigation bar.
 */
export function getMobileBottomNavItems(
    lang: string,
    t: Record<string, string>,
    isHome: boolean,
): readonly NavItem[] {
    const prefix = lang === defaultLang ? '' : `/${lang}`;
    const homeLink = prefix === '' ? '/' : `${prefix}/`;
    const anchorPrefix = isHome ? '' : homeLink;

    return [
        {
            key: 'home',
            label: t['nav.home'] ?? 'Home',
            href: homeLink,
            icon: 'lucide:home',
            accent: 'primary',
        },
        {
            key: 'projects',
            label: t['nav.projects'] ?? 'Projects',
            href: `${anchorPrefix}#projects`,
            icon: 'lucide:layers',
            accent: 'primary',
        },
        {
            key: 'music',
            label: t['nav.music'] ?? 'Music',
            href: `${anchorPrefix}#music`,
            icon: 'lucide:disc-3',
            accent: 'secondary',
        },
        {
            key: 'about',
            label: t['nav.about'] ?? 'About',
            href: `${anchorPrefix}#about`,
            icon: 'lucide:user',
            accent: 'primary',
        },
    ];
}
