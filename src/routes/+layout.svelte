<script lang="ts">
	import { page } from '$app/state';
	import { messages, toLocale } from '#lib/i18n/index.ts';
	import '@fontsource/ibm-plex-sans/400.css';
	import '@fontsource/ibm-plex-sans/500.css';
	import '@fontsource/ibm-plex-sans/600.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import './layout.css';
	import favicon from '#lib/assets/logo.svg';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
	let { children }: LayoutProps = $props();

	// The server sets the language of the first page; this follows later navigation
	$effect(() => {
		document.documentElement.lang = locale;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a
	href="#main"
	class="sr-only z-30 bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
>
	{t.skip}
</a>

<Header />
{@render children()}
<Footer />
