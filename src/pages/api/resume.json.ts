import type { APIContext } from 'astro';

import { buildResumePayload } from '../../lib/resume-builder';

export function GET({ site }: APIContext) {
    const origin = site ? site.toString() : 'https://tommasoscalici.dev';
    const payload = buildResumePayload(origin);

    return new Response(JSON.stringify(payload, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
        },
    });
}
