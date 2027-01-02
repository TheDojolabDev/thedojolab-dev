import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	RESEND_API_KEY: {
		// Optional, so the site still builds and runs without it; only the contact form needs it
		schema: (value) => value,
		description: 'Resend API key that sends the contact form messages'
	}
});
