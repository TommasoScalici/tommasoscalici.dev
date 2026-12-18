import type { APIContext } from 'astro';
import { getImage } from 'astro:assets';
import { type CollectionEntry, getCollection } from 'astro:content';

export async function GET({ site }: APIContext) {
    const music: CollectionEntry<'music'>[] = (await getCollection('music')).sort((a, b) => {
        const dateA = a.data.releaseDate ?? a.data.year;
        const dateB = b.data.releaseDate ?? b.data.year;
        return dateB.localeCompare(dateA);
    });

    const baseUrl = site ?? new URL('https://tommasoscalici.dev');

    const payload = await Promise.all(
        music.map(async (entry) => {
            const optimizedCover = await getImage({
                src: entry.data.coverImage,
                format: 'webp',
                width: 640,
            });
            const coverImage = new URL(optimizedCover.src, baseUrl).toString();

            return {
                id: entry.id,
                data: {
                    ...entry.data,
                    coverImage,
                },
            };
        }),
    );

    return new Response(JSON.stringify(payload), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    });
}
