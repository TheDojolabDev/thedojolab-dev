import type { Handle } from '@sveltejs/kit/hooks';
import { toLocale } from '#lib/i18n/index.ts';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', toLocale(event.params.lang))
	});
