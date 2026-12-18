import type { ImageMetadata } from 'astro';

export interface Project {
    title: string;
    description: string; // Supports Markdown or simple text
    techStack: string[];
    repoUrl?: string;
    demoUrl?: string;
    playStoreUrl?: string;
    featured?: boolean;
    status?: 'live' | 'coming-soon' | 'open-source';
    order?: number;
}

export interface PlatformLinks {
    spotify?: string;
    apple?: string;
    deezer?: string;
    tidal?: string;
    amazon?: string;
    youtube?: string;
    bandcamp?: string;
}

export interface SmartLink {
    label: string;
    url: string;
    icon: string;
    color: string;
    hoverBorder: string;
}

export interface TrackItem {
    name: string;
    duration?: string;
    isrcCode?: string;
}

export interface MusicRelease {
    title: string;
    year: string;
    releaseDate?: string;
    genre: string;
    coverImage: ImageMetadata;
    type: 'Album' | 'EP' | 'Single';
    links?: PlatformLinks;
    tracks?: TrackItem[];
    isUpcoming?: boolean;
    presaveLink?: string;
}
