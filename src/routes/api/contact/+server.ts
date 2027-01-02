import { error } from '@sveltejs/kit';
import { RESEND_API_KEY } from '$app/env/private';
import { contact } from '#lib/content.ts';
import { enquiryEmail, parseAttachment, parseEnquiry } from '#lib/server/enquiry.ts';
import type { RequestHandler } from './$types';

// The rest of the site is prerendered; this has to run on the server
export const prerender = false;

export const POST: RequestHandler = async ({ request, fetch }) => {
	const data = await request.formData();

	// Hidden from people, so only bots fill it in. Answer as if it worked.
	if (data.get('website')) return new Response(null, { status: 204 });

	const enquiry = parseEnquiry(data);
	if (!enquiry) error(400, 'Invalid enquiry');
	const attachment = await parseAttachment(data);
	if (attachment === null) error(400, 'Invalid attachment');
	if (!RESEND_API_KEY) error(500, 'RESEND_API_KEY is not set');

	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${RESEND_API_KEY}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(enquiryEmail(enquiry, contact.email, attachment))
	});

	if (!response.ok) {
		console.error(`Resend returned ${response.status}: ${await response.text()}`);
		error(502, 'Could not send the message');
	}

	return new Response(null, { status: 204 });
};
