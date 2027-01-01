<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- root paths (no base path) and mailto links */
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Logo from '#lib/components/Logo.svelte';
	import { contact, navigation } from '#lib/content.ts';

	let menu: HTMLDialogElement;
	// The home page section being read
	let section = $state('');

	function findSection() {
		// #contact has no link of its own, so nothing is highlighted there
		const ids = [...navigation.map(({ href }) => href.split('#')[1]), 'contact'];
		section =
			ids.findLast((id) => {
				const top = id && document.getElementById(id)?.getBoundingClientRect().top;
				return typeof top === 'number' && top < window.innerHeight / 3;
			}) ?? '';
	}

	function current(href: string) {
		if (href === page.url.pathname) return 'page';
		if (page.url.pathname === '/' && href === `/#${section}`) return 'location';
	}

	afterNavigate(findSection);
</script>

<svelte:window onscroll={findSection} onresize={findSection} />

<header class="sticky top-0 z-20 bg-brand text-white">
	<div class="wrap flex items-center gap-8 py-5 md:py-8 xl:gap-12">
		<a href="/" aria-label="The Dojolab, home">
			<Logo />
		</a>
		<nav aria-label="Main" class="hidden flex-1 lg:block">
			<ul class="flex items-center gap-4 xl:gap-11">
				{#each navigation as item, index (item.href)}
					<!-- The separate pages (the last three items) sit on the far right -->
					<li class={{ 'ml-auto': index === navigation.length - 3 }}>
						<a
							href={item.href}
							class="block py-2 label whitespace-nowrap underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-2"
							aria-current={current(item.href)}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<button
			type="button"
			class="ml-auto cursor-pointer label lg:hidden"
			aria-haspopup="dialog"
			onclick={() => menu.showModal()}
		>
			Menu
		</button>
	</div>
</header>

<dialog
	bind:this={menu}
	aria-label="Menu"
	class="m-0 h-dvh max-h-none w-full max-w-none bg-brand text-white"
>
	<div class="wrap flex min-h-full flex-col gap-10 py-5 md:py-8">
		<div class="flex min-h-11 items-center justify-between">
			<Logo />
			<button type="button" class="cursor-pointer label" onclick={() => menu.close()}>
				Close
			</button>
		</div>
		<nav aria-label="Main">
			<ul class="border-t border-ink">
				{#each navigation as item (item.href)}
					<li class="border-b border-ink">
						<a
							href={item.href}
							class="block py-4 text-2xl font-medium tracking-[-0.0625em] underline-offset-8 hover:bg-ink hover:text-white aria-[current]:underline aria-[current]:decoration-2 md:text-[2rem]"
							aria-current={current(item.href)}
							onclick={() => menu.close()}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<a href={contact.booking} class="pill pill-solid self-start">Book a 30-min call</a>
	</div>
</dialog>
