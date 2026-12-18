import { type CollectionEntry, getCollection } from 'astro:content';

export async function GET() {
    const bio: CollectionEntry<'bio'>[] = await getCollection('bio');

    const payload = bio.map((entry) => ({
        id: entry.id,
        data: entry.data,
    }));

    return new Response(JSON.stringify(payload), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    });
}
