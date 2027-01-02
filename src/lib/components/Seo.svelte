<script lang="ts">
	import { page } from '$app/state';
	import { company, siteUrl } from '#lib/content.ts';
	import { locales, localize, toLocale } from '#lib/i18n/index.ts';

	let { title, description }: { title: string; description: string } = $props();

	const locale = $derived(toLocale(page.params.lang));
	const path = $derived(
		locale === 'en' ? page.url.pathname : page.url.pathname.slice(locale.length + 1) || '/'
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={company.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<!-- Sharing sites need absolute URLs, so these wait for a domain -->
	{#if siteUrl}
		<link rel="canonical" href="{siteUrl}{page.url.pathname}" />
		<meta property="og:url" content="{siteUrl}{page.url.pathname}" />
		<meta property="og:image" content="{siteUrl}/og.png" />
		<meta name="twitter:card" content="summary_large_image" />
		{#each locales as other (other)}
			<link rel="alternate" hreflang={other} href="{siteUrl}{localize(path, other)}" />
		{/each}
	{/if}
</svelte:head>
