<script lang="ts">
	import { page } from '$app/state';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- plain root paths; no base path configured */
	import { company } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
	const text = $derived(page.status === 404 ? t.errorPage.notFound : t.errorPage.other);
</script>

<svelte:head>
	<title>{text.title} | {company.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<p class="label">/ {page.status}</p>
		<h1 class="mt-4 text-[2.5rem] leading-[1.15]">{text.title}</h1>
		<p class="mt-8 max-w-xl text-lg">{text.text}</p>
		<div class="mt-12 flex flex-col gap-4 sm:flex-row">
			<a href={localize('/', locale)} class="pill pill-solid">{t.errorPage.home}</a>
			<a href={localize('/contact', locale)} class="pill pill-outline">{t.nav.contact}</a>
		</div>
	</div>
</main>
