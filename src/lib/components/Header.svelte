<script lang="ts">
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- root paths (no base path) and mailto links */
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import LanguageSwitcher from '#lib/components/LanguageSwitcher.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import { navigation, contact } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
	let menu: HTMLDialogElement;
	// The home page section being read
	let section = $state('');

	function findSection() {
		// #contact has no link of its own, so nothing is highlighted there
		const ids = [...navigation.map(({ path }) => path.split('#')[1]), 'contact'];
		section =
			ids.findLast((id) => {
				const top = id && document.getElementById(id)?.getBoundingClientRect().top;
				return typeof top === 'number' && top < window.innerHeight / 3;
			}) ?? '';
	}

	function current(href: string) {
		if (href === page.url.pathname) return 'page';
		if (page.url.pathname === localize('/', locale) && href === localize(`/#${section}`, locale))
			return 'location';
	}

	afterNavigate(findSection);
</script>

<svelte:window onscroll={findSection} onresize={findSection} />

<header class="sticky top-0 z-20 bg-brand text-white">
	<div class="wrap flex items-center gap-8 py-5 md:py-8 xl:gap-12">
		<a href={localize('/', locale)} aria-label={t.home}>
			<Logo />
		</a>
		<nav aria-label={t.mainNav} class="hidden flex-1 xl:block">
			<ul class="flex items-center gap-4 2xl:gap-8">
				{#each navigation as item, index (item.key)}
					{const href = $derived(localize(item.path, locale))}
					<!-- The separate pages (the last three items) sit on the far right -->
					<li class={{ 'ml-auto': index === navigation.length - 3 }}>
						<a
							{href}
							class="block py-2 label whitespace-nowrap underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-2"
							aria-current={current(href)}
						>
							{t.nav[item.key]}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<div class="ml-auto flex items-center gap-6 xl:ml-0">
			<LanguageSwitcher />
			<button
				type="button"
				class="cursor-pointer label xl:hidden"
				aria-haspopup="dialog"
				onclick={() => menu.showModal()}
			>
				{t.menu}
			</button>
		</div>
	</div>
</header>

<dialog
	bind:this={menu}
	aria-label={t.menu}
	class="m-0 h-dvh max-h-none w-full max-w-none bg-brand text-white"
>
	<div class="wrap flex min-h-full flex-col gap-10 py-5 md:py-8">
		<div class="flex min-h-11 items-center justify-between">
			<Logo />
			<button type="button" class="cursor-pointer label" onclick={() => menu.close()}>
				{t.close}
			</button>
		</div>
		<nav aria-label={t.mainNav}>
			<ul class="border-t border-ink">
				{#each navigation as item (item.key)}
					{const href = $derived(localize(item.path, locale))}
					<li class="border-b border-ink">
						<a
							{href}
							class="block py-4 text-2xl font-medium tracking-[-0.0625em] underline-offset-8 hover:bg-ink hover:text-white aria-[current]:underline aria-[current]:decoration-2 md:text-[2rem]"
							aria-current={current(href)}
							onclick={() => menu.close()}
						>
							{t.nav[item.key]}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<a href={contact.booking} target="_blank" rel="noopener" class="pill pill-solid self-start">
			{t.book}
		</a>
	</div>
</dialog>
