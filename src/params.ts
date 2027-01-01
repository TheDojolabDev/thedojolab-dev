import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	// English has no prefix, so only the other languages match
	lang: (param) => (param === 'nl' || param === 'fr' ? param : undefined)
});
