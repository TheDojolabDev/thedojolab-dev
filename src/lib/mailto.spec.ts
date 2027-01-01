import { describe, expect, it } from 'vitest';
import { enquiryMailto } from './mailto';

describe('enquiryMailto', () => {
	const enquiry = {
		name: 'Ann',
		email: 'ann@acme.test',
		company: '',
		message: 'R&D budget?\nCall me'
	};

	it('keeps special characters and line breaks inside the body', () => {
		const url = new URL(enquiryMailto('to@dojo.test', enquiry));

		expect(url.searchParams.get('subject')).toBe('Enquiry from Ann');
		expect(url.searchParams.get('body')).toBe('R&D budget?\nCall me\n\nAnn\nann@acme.test');
		expect(url.search).not.toContain('+');
	});
});
