<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- root paths (no base path) and mailto links */
	import { company, contact, engagements, navigation } from '#lib/content.ts';

	const columns = [
		{ title: 'Explore', links: navigation },
		{
			title: 'Engagements',
			links: engagements.map(({ id, name }) => ({ label: name, href: `/#${id}` }))
		},
		{
			title: 'Get in touch',
			links: [
				{ label: 'Book a 30-min call', href: contact.booking },
				{ label: 'Submit your RFP', href: contact.rfp },
				{ label: 'Privacy notice', href: '/privacy' }
			]
		}
	];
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
							<li><a href={link.href} class="hover:underline">{link.label}</a></li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="mt-16 flex flex-wrap justify-between gap-6 border-t border-white/60 pt-6">
			<address class="not-italic">
				{company.legalName}<br />
				{company.street}, {company.city}, {company.country}<br />
				<a href="mailto:{contact.email}" class="underline underline-offset-4">{contact.email}</a>
			</address>
			<div class="sm:text-right">
				<p>VAT {company.vat}</p>
				<p>{company.register}</p>
				<p>Peppol ID {company.peppol}</p>
				<p>© {new Date().getFullYear()} {company.legalName}</p>
			</div>
		</div>
	</div>
</footer>
