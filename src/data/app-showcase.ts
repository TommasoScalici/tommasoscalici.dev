export interface LocalizedText {
    readonly en: string;
    readonly it: string;
}

export interface AppShowcaseBadge {
    readonly icon: string;
    readonly label: string | LocalizedText;
    readonly accent?: 'primary' | 'secondary' | 'neutral';
}

export interface AppShowcaseFeature {
    readonly icon: string;
    readonly title: LocalizedText;
    readonly description: LocalizedText;
}

export interface AppShowcaseLegalLink {
    readonly icon: string;
    readonly slug: string;
    readonly title: LocalizedText;
    readonly description: LocalizedText;
}

export interface AppShowcaseFaqItem {
    readonly question: LocalizedText;
    readonly answer: LocalizedText;
}

export interface AppShowcaseData {
    readonly slug: string;
    readonly status: 'live' | 'coming-soon';
    readonly playStoreUrl?: string;
    readonly repoUrl?: string;
    readonly supportEmail: string;
    readonly developerName: string;
    readonly googleUserPolicyUrl: string;
    readonly seo: {
        readonly title: LocalizedText;
        readonly description: LocalizedText;
    };
    readonly hero: {
        readonly statusLabel?: LocalizedText;
        readonly badges: readonly AppShowcaseBadge[];
        readonly appNamePrefix: string;
        readonly appNameSuffix?: string;
        readonly subtitle: LocalizedText;
        readonly ctaPlayStore?: LocalizedText;
        readonly ctaGitHub?: LocalizedText;
        readonly ctaComingSoon?: LocalizedText;
        readonly disclaimer?: LocalizedText;
    };
    readonly features: {
        readonly sectionTitle: LocalizedText;
        readonly sectionSubtitle: LocalizedText;
        readonly items: readonly AppShowcaseFeature[];
    };
    readonly oauth: {
        readonly title: LocalizedText;
        readonly subtitle: LocalizedText;
        readonly p1Label: LocalizedText;
        readonly p1Text: LocalizedText;
        readonly p2Label: LocalizedText;
        readonly p2Part1: LocalizedText;
        readonly p2Part2: LocalizedText;
        readonly p3Label: LocalizedText;
        readonly p3Part1: LocalizedText;
        readonly policyLinkText: string;
    };
    readonly legal: {
        readonly sectionTitle: LocalizedText;
        readonly sectionSubtitle: LocalizedText;
        readonly readDocument: LocalizedText;
        readonly links: readonly AppShowcaseLegalLink[];
    };
    readonly accessibility?: {
        readonly title: LocalizedText;
        readonly subtitle: LocalizedText;
        readonly items: readonly {
            readonly label: LocalizedText;
            readonly text: LocalizedText;
        }[];
        readonly feedbackPrefix: LocalizedText;
    };
    readonly faq?: {
        readonly sectionTitle: LocalizedText;
        readonly sectionSubtitle: LocalizedText;
        readonly items: readonly AppShowcaseFaqItem[];
    };
    readonly contact: {
        readonly developerLabel: LocalizedText;
        readonly supportLabel: LocalizedText;
    };
}
