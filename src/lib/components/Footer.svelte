<script lang="ts">
	import { page } from '$app/state';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- root paths (no base path) and mailto links */
	import { company, contact, engagements, navigation } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);

	const columns = $derived([
		{
			title: t.footer.explore,
			links: navigation.map(({ key, path }) => ({
				label: t.nav[key],
				href: localize(path, locale)
			}))
		},
		{
			title: t.footer.engagements,
			links: engagements.map(({ id, name }) => ({
				label: name,
				href: localize(`/#${id}`, locale)
			}))
		},
		{
			title: t.footer.getInTouch,
			links: [
				{ label: t.book, href: contact.booking, external: true },
				{ label: t.rfp, href: localize('/contact', locale) },
				{ label: t.footer.privacy, href: localize('/privacy', locale) }
			]
		}
	]);
</script>

<footer class="bg-brand text-white">
	<div class="wrap pt-20 pb-10">
		<div class="grid gap-12 md:grid-cols-3">
			{#each columns as column (column.title)}
				<div class="label">
					<h2 class="border-b border-white/60 pb-5 label">
						/ {column.title}
					</h2>
					<ul class="mt-6 space-y-3">
						{#each column.links as link (link.label)}
							<li>
								<a
									href={link.href}
									target={'external' in link ? '_blank' : undefined}
									rel={'external' in link ? 'noopener' : undefined}
									class="underline-offset-8 hover:underline"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="mt-16 flex flex-wrap justify-between gap-6 border-t border-white/60 pt-6">
			<address class="not-italic">
				{company.legalName}<br />
				{company.street}, {company.city}, {t.country}<br />
				<a href="mailto:{contact.email}" class="underline underline-offset-4">{contact.email}</a>
			</address>
			<div class="sm:text-right">
				<p>{t.footer.vat} {company.vat}</p>
				<p>{company.register}</p>
				<p>Peppol ID {company.peppol}</p>
				<p>© {new Date().getFullYear()} {company.legalName}</p>
			</div>
		</div>
	</div>
</footer>
