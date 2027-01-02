import { error } from '@sveltejs/kit';

// Catches unknown addresses, so the error page knows which language to use
export const prerender = false;

export const load = () => error(404);
