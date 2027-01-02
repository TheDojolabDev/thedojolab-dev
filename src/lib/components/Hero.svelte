<script lang="ts">
	import { page } from '$app/state';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and external links */
	import { onMount } from 'svelte';
	import { standards, contact } from '#lib/content.ts';

	const after = '+ frontend: ai-ready';
	let typed = $state(after);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		typed = '+ ';
		const timer = setInterval(() => {
			typed = after.slice(0, typed.length + 1);
			if (typed === after) clearInterval(timer);
		}, 90);

		return () => clearInterval(timer);
	});

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
</script>

<section class="bg-brand text-white">
	<div class="wrap pt-8 pb-16 md:pt-16 md:pb-24">
		<h1 class="max-w-3xl text-[2.5rem] leading-[1.15]">
			{t.hero.titleStart} <span class="block">{t.hero.titleEnd}</span>
		</h1>
		<p class="mt-8 max-w-3xl text-lg font-medium md:text-xl">
			{t.hero.intro}
		</p>

		<div class="mt-6 font-mono text-base md:text-xl">
			<p class="sr-only">{t.hero.diff}</p>
			<div aria-hidden="true" class="flex flex-col items-start gap-1">
				<span class="bg-sky px-3 py-1 text-ink">- frontend: legacy</span>
				<span class="bg-sky px-3 py-1 text-ink">{typed}<span class="cursor">█</span></span>
			</div>
		</div>

		<div class="mt-8 flex flex-col gap-4 sm:flex-row md:mt-10">
			<a href={contact.booking} target="_blank" rel="noopener" class="pill pill-solid">{t.book}</a>
			<a href={localize('/contact', locale)} class="pill pill-outline">{t.rfp}</a>
		</div>

		<div class="mt-10 space-y-8 md:mt-12">
			{#each standards as group, index (group.key)}
				<div>
					<p id="standards-{index}" class="text-lg">{t.hero[group.key]}</p>
					<ul
						aria-labelledby="standards-{index}"
						class="mt-5 flex flex-wrap gap-x-10 gap-y-3 text-xl font-semibold tracking-tight"
					>
						{#each group.items as item (item.name)}
							<li>
								<a
									href={item.href}
									target="_blank"
									rel="external noopener noreferrer"
									class="underline decoration-1 underline-offset-4 hover:decoration-2"
								>
									{item.name}<span class="sr-only"> {t.newTab}</span>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.cursor {
		animation: blink 1s step-end 5;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cursor {
			animation: none;
		}
	}
</style>
