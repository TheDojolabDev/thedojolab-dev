import { siteUrl } from '#lib/content.ts';
import { locales, localize } from '#lib/i18n/index.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

const paths = ['/', '/cases', '/how-we-work', '/contact', '/privacy'];

export const GET: RequestHandler = () => {
	const urls = paths.flatMap((path) => {
		// Every language version lists all of them, itself included
		const alternates = locales
			.map(
				(locale) =>
					`<xhtml:link rel="alternate" hreflang="${locale}" href="${siteUrl}${localize(path, locale)}" />`
			)
			.join('');
		return locales.map(
			(locale) => `<url><loc>${siteUrl}${localize(path, locale)}</loc>${alternates}</url>`
		);
	});

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
};
