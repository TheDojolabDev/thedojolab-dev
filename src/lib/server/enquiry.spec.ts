import { describe, expect, it } from 'vitest';
import { enquiryEmail, parseAttachment, parseEnquiry } from './enquiry';

function form(fields: Record<string, string>) {
	const data = new FormData();
	for (const [key, value] of Object.entries(fields)) data.set(key, value);
	return data;
}

const valid = { name: 'Ann', email: 'ann@acme.test', message: 'R&D budget?\nCall me' };

describe('parseEnquiry', () => {
	it('accepts an enquiry without a company', () => {
		expect(parseEnquiry(form(valid))).toEqual({ ...valid, company: '' });
	});

	it.each([
		{ name: ' ' },
		{ email: 'ann' },
		{ email: 'ann@acme.test, other@acme.test' },
		{ message: '' },
		{ message: 'x'.repeat(5001) }
	])('rejects %o', (change) => {
		expect(parseEnquiry(form({ ...valid, ...change }))).toBeNull();
	});
});

describe('enquiryEmail', () => {
	it('replies to the visitor and leaves out an empty company', () => {
		const email = enquiryEmail({ ...valid, company: '' }, 'to@dojo.test');

		expect(email.reply_to).toBe('ann@acme.test');
		expect(email.text).toBe('R&D budget?\nCall me\n\nAnn\nann@acme.test');
	});
});

describe('parseAttachment', () => {
	function upload(name: string, content: string) {
		const data = new FormData();
		data.set('attachment', new File([content], name));
		return parseAttachment(data);
	}

	it('encodes a PDF for Resend', async () => {
		expect(await upload('../rfp.PDF', '%PDF-1.7')).toEqual({
			filename: '.._rfp.PDF',
			content: Buffer.from('%PDF-1.7').toString('base64')
		});
	});

	it('is optional', async () => {
		expect(await parseAttachment(new FormData())).toBeUndefined();
		expect(await upload('', '')).toBeUndefined();
	});

	it.each([
		['setup.exe', '%PDF-1.7'],
		['renamed.pdf', 'MZ not a PDF'],
		['large.pdf', '%PDF' + 'x'.repeat(4_000_000)]
	])('rejects %s', async (name, content) => {
		expect(await upload(name, content)).toBeNull();
	});
});
