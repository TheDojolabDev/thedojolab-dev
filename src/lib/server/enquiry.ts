import { isAllowedAttachment } from '../attachment';

// The first bytes of a PDF, a .doc and a .docx file
const signatures = ['25504446', 'd0cf11e0', '504b0304'];

export interface Attachment {
	filename: string;
	// Base64, as Resend expects it
	content: string;
}

// Returns undefined without a file, and null for a file that is not accepted
export async function parseAttachment(data: FormData): Promise<Attachment | null | undefined> {
	const file = data.get('attachment');
	// An empty file field is sent as a nameless file without content
	if (!file || (typeof file !== 'string' && !file.name && !file.size)) return undefined;
	if (typeof file === 'string' || !isAllowedAttachment(file)) return null;

	const content = Buffer.from(await file.arrayBuffer());
	if (!signatures.includes(content.subarray(0, 4).toString('hex'))) return null;

	// Without any path or control characters
	const filename = file.name.replace(/[\\/\p{Cc}]/gu, '_').slice(-200);
	return { filename, content: content.toString('base64') };
}

export interface Enquiry {
	name: string;
	email: string;
	company: string;
	message: string;
}

const limits = { name: 200, email: 254, company: 200, message: 5000 };

// Returns null when a required field is missing, too long or not what it should be
export function parseEnquiry(data: FormData): Enquiry | null {
	const enquiry = { name: '', email: '', company: '', message: '' };

	for (const key of Object.keys(limits) as (keyof Enquiry)[]) {
		const value = data.get(key) ?? '';
		if (typeof value !== 'string' || value.length > limits[key]) return null;
		enquiry[key] = value.trim();
	}

	const { name, email, message } = enquiry;
	if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
	return enquiry;
}

export function enquiryEmail(
	{ name, email, company, message }: Enquiry,
	to: string,
	attachment?: Attachment
) {
	return {
		// Resend only sends from a domain that is verified in the account
		from: 'The Dojolab website <website@dojolab.dev>',
		to,
		reply_to: email,
		subject: `Enquiry from ${name.replace(/\s+/g, ' ')}`,
		text: [message, '', name, company, email].filter((line, i) => i < 2 || line).join('\n'),
		attachments: attachment && [attachment]
	};
}
