<script lang="ts">
	import { page } from '$app/state';
	import { messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import Seo from '#lib/components/Seo.svelte';
	import { cases, contact } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
</script>

<Seo {...t.seo.cases} />

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">{t.casesPage.title}</h1>
		<p class="mt-8 max-w-2xl text-lg md:text-xl">{t.casesPage.lead}</p>

		<div class="grid-lines mt-14 md:grid-cols-2">
			{#each cases as key (key)}
				{const item = $derived(t.cases[key])}
				<article class="flex flex-col gap-6 bg-paper p-8">
					<h2 class="text-2xl leading-tight">{item.title}</h2>
					<p class="text-lg">{item.problem}</p>
					<p class="mt-auto text-lg">
						<span class="block label">{t.casesPage.help}</span>{item.help}
					</p>
				</article>
			{/each}
		</div>

		<a href={contact.booking} target="_blank" rel="noopener" class="pill pill-solid mt-14">
			{t.book}
		</a>
	</div>
</main>
