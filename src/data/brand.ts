import rawBrand from './brand.json';

export interface BrandLogo {
    readonly viewBox: string;
    readonly paths: readonly string[];
}

export interface BrandIdentity {
    readonly name: string;
    readonly primaryRole: string;
    readonly stackLine: string;
    readonly domain: string;
    readonly logo: BrandLogo;
}

export interface BrandOgCard {
    readonly title: string;
    readonly primarySubtitle: string;
    readonly secondarySubtitle: string;
    readonly domain: string;
}

export const brandIdentity: BrandIdentity = rawBrand;

export const brandLogo: BrandLogo = brandIdentity.logo;

export const brandOgCard: BrandOgCard = {
    title: brandIdentity.name.toUpperCase(),
    primarySubtitle: brandIdentity.primaryRole,
    secondarySubtitle: brandIdentity.stackLine,
    domain: brandIdentity.domain,
};
