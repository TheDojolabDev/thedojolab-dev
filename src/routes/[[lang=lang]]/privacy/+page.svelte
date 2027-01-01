<script lang="ts">
	import { page } from '$app/state';
	import { messages, toLocale } from '#lib/i18n/index.ts';
	import Seo from '#lib/components/Seo.svelte';
	import { company, contact } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
	const { sections: text } = $derived(t.privacy);
	// Have this checked before going live, and add any new provider (hosting, forms, booking)
	const sections = $derived([
		{
			title: text.responsible,
			text: `${company.legalName}, ${company.street}, ${company.city}, ${t.country}. ${t.footer.vat} ${company.vat}.`
		},
		text.collect,
		text.basis,
		text.recipients,
		text.retention,
		text.rights
	]);
</script>

<Seo {...t.seo.privacy} />

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">{t.privacy.title}</h1>
		<div class="mt-10 max-w-2xl space-y-8 text-lg">
			{#each sections as section (section.title)}
				<section>
					<h2 class="text-2xl">{section.title}</h2>
					<p class="mt-3">{section.text}</p>
				</section>
			{/each}
			<p>{t.privacy.questions} {contact.email}</p>
		</div>
	</div>
</main>
