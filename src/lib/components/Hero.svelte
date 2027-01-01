<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and external links */
	import { onMount } from 'svelte';
	import { contact, standards } from '#lib/content.ts';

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
</script>

<section class="bg-brand text-white">
	<div class="wrap pt-8 pb-16 md:pt-16 md:pb-24">
		<h1 class="max-w-3xl text-[2.5rem] leading-[1.15]">
			We don't make websites. <span class="block">We modernize enterprise frontends.</span>
		</h1>
		<p class="mt-8 max-w-3xl text-lg font-medium md:text-xl">
			Is your frontend slowing you down? We fix it, focusing on quality, fast delivery, UX,
			security, performance and accessibility, built to industry standards.
		</p>

		<div class="mt-6 font-mono text-base md:text-xl">
			<p class="sr-only">From a legacy frontend to an AI-ready frontend.</p>
			<div aria-hidden="true" class="flex flex-col items-start gap-1">
				<span class="bg-sky px-3 py-1 text-ink">- frontend: legacy</span>
				<span class="bg-sky px-3 py-1 text-ink">{typed}<span class="cursor">█</span></span>
			</div>
		</div>

		<div class="mt-8 flex flex-col gap-4 sm:flex-row md:mt-10">
			<a href={contact.booking} class="pill pill-solid">Book a 30-min call</a>
			<a href={contact.rfp} class="pill pill-outline">Submit your RFP</a>
		</div>

		<div class="mt-10 space-y-8 md:mt-12">
			{#each standards as group, index (group.label)}
				<div>
					<p id="standards-{index}" class="text-lg">{group.label}</p>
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
									{item.name}<span class="sr-only"> (opens in a new tab)</span>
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
