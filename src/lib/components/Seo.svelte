<script lang="ts">
	import { page } from '$app/state';
	import { company, siteUrl } from '#lib/content.ts';

	let { title, description }: { title: string; description: string } = $props();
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
		<meta property="og:url" content="{siteUrl}{page.url.pathname}" />
		<meta property="og:image" content="{siteUrl}/og.png" />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>
