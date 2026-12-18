import { type CollectionEntry, getCollection } from 'astro:content';

export async function GET() {
    const projects: CollectionEntry<'projects'>[] = (await getCollection('projects')).sort(
        (a, b) => (a.data.order ?? 99) - (b.data.order ?? 99),
    );

    const payload = projects.map((entry) => ({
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
