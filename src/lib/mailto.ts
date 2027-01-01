export interface Enquiry {
	name: string;
	email: string;
	company: string;
	message: string;
}

// encodeURIComponent rather than URLSearchParams: mail apps show "+" literally
export function enquiryMailto(to: string, { name, email, company, message }: Enquiry): string {
	const subject = `Enquiry from ${name}`;
	const body = [message, '', name, company, email].filter((line, i) => i < 2 || line).join('\n');
	return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
