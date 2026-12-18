import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

import { getLocalizedContent } from '../lib/i18n-utils';
import { buildLlmsTxt } from '../lib/llms-builder';

export async function GET({ site }: APIContext) {
    const origin = site ? site.toString() : 'https://tommasoscalici.dev';

    const [projects, caseStudies, music] = await Promise.all([
        getCollection('projects'),
        getCollection('caseStudies'),
        getCollection('music'),
    ]);

    const sortedProjects = [...projects].sort(
        (a, b) => (a.data.order ?? 99) - (b.data.order ?? 99),
    );
    const sortedCaseStudies = [...caseStudies].sort((a, b) => a.data.order - b.data.order);
    const sortedMusic = [...music].sort((a, b) => {
        const dateA = a.data.releaseDate ?? a.data.year;
        const dateB = b.data.releaseDate ?? b.data.year;
        return dateB.localeCompare(dateA);
    });

    const content = buildLlmsTxt({
        siteOrigin: origin,
        projects: sortedProjects.map((project) => ({
            slug: project.id,
            title: getLocalizedContent(project.data.title, 'en', 'en'),
            description: getLocalizedContent(project.data.description, 'en', 'en'),
            status: project.data.status,
            demoPath: project.data.demoUrl
                ? typeof project.data.demoUrl === 'string'
                    ? project.data.demoUrl
                    : getLocalizedContent(project.data.demoUrl, 'en', 'en')
                : undefined,
        })),
        caseStudies: sortedCaseStudies.map((cs) => ({
            slug: cs.id,
            title: cs.data.title.en,
            summary: cs.data.summary.en,
            status: cs.data.status,
            timeframe: cs.data.timeframe,
        })),
        music: sortedMusic.map((release) => ({
            title: release.data.title,
            type: release.data.type,
            year: release.data.year,
            genre: release.data.genre,
            tracksCount: release.data.tracks?.length ?? 0,
        })),
    });

    return new Response(content, {
        status: 200,
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
}
