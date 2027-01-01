<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- root paths, no base path configured */
	import { page } from '$app/state';
	import { languageNames, locales, localize, messages, toLocale } from '#lib/i18n/index.ts';

	const locale = $derived(toLocale(page.params.lang));
	// The current page without its language prefix
	const path = $derived(
		locale === 'en' ? page.url.pathname : page.url.pathname.slice(locale.length + 1) || '/'
	);
</script>

<ul class="flex gap-3" aria-label={messages[locale].language}>
	{#each locales as other (other)}
		<li>
			<a
				href={localize(path, other)}
				hreflang={other}
				lang={other}
				aria-label={languageNames[other]}
				aria-current={other === locale ? 'true' : undefined}
				class="block py-2 label underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-2"
			>
				{other}
			</a>
		</li>
	{/each}
</ul>
