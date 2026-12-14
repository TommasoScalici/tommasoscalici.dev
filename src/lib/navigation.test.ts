import { describe, expect, it } from 'vitest';

import { ui } from '../i18n/ui';
import { getActiveNavKey, getMobileBottomNavItems, getPrimaryNavItems } from './navigation';

describe('getActiveNavKey', () => {
    it('resolves home for English and Italian root paths', () => {
        expect(getActiveNavKey('/')).toBe('home');
        expect(getActiveNavKey('/it')).toBe('home');
        expect(getActiveNavKey('/it/')).toBe('home');
    });

    it('resolves projects for projects and apps routes', () => {
        expect(getActiveNavKey('/projects/')).toBe('projects');
        expect(getActiveNavKey('/it/projects/')).toBe('projects');
        expect(getActiveNavKey('/apps/taxcode/')).toBe('projects');
        expect(getActiveNavKey('/it/apps/alnetto/')).toBe('projects');
    });

    it('resolves music, about, and uses routes in EN and IT', () => {
        expect(getActiveNavKey('/music/')).toBe('music');
        expect(getActiveNavKey('/it/music/')).toBe('music');
        expect(getActiveNavKey('/about/')).toBe('about');
        expect(getActiveNavKey('/it/about/')).toBe('about');
        expect(getActiveNavKey('/uses/')).toBe('uses');
        expect(getActiveNavKey('/it/uses/')).toBe('uses');
    });

    it('returns null for legal and 404 routes', () => {
        expect(getActiveNavKey('/privacy-policy/')).toBeNull();
        expect(getActiveNavKey('/it/cookie-policy/')).toBeNull();
        expect(getActiveNavKey('/404')).toBeNull();
    });
});

describe('getPrimaryNavItems', () => {
    it('builds EN desktop nav items with semantic accents', () => {
        const items = getPrimaryNavItems('en', ui.en, true);
        expect(items.map((item) => item.key)).toEqual(['projects', 'music', 'about', 'uses']);
        expect(items.map((item) => item.href)).toEqual(['#projects', '#music', '#about', '/uses/']);
        expect(items.find((item) => item.key === 'music')?.accent).toBe('secondary');
        expect(items.find((item) => item.key === 'projects')?.accent).toBe('primary');
    });

    it('builds IT desktop nav items with /it/ prefix when off-home', () => {
        const items = getPrimaryNavItems('it', ui.it, false);
        expect(items.map((item) => item.href)).toEqual([
            '/it/#projects',
            '/it/#music',
            '/it/#about',
            '/it/uses/',
        ]);
    });
});

describe('getMobileBottomNavItems', () => {
    it('builds 4 mobile link slots with Home first', () => {
        const enItems = getMobileBottomNavItems('en', ui.en, false);
        expect(enItems.map((item) => item.key)).toEqual(['home', 'projects', 'music', 'about']);
        expect(enItems[0]?.href).toBe('/');
        expect(enItems[2]?.accent).toBe('secondary');

        const itItems = getMobileBottomNavItems('it', ui.it, true);
        expect(itItems[0]?.href).toBe('/it/');
        expect(itItems[1]?.href).toBe('#projects');
    });
});
