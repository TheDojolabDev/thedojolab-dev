<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import Seo from '#lib/components/Seo.svelte';
	import { cases, contact } from '#lib/content.ts';
</script>

<Seo
	title="Cases | The Dojolab"
	description="Common frontend problems we solve: outdated technology, risky rewrites, pentest findings, poor UX, AI without guardrails and more."
/>

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">Cases</h1>
		<p class="mt-8 max-w-2xl text-lg md:text-xl">Problems we often see. Do you recognize one?</p>

		<div class="grid-lines mt-14 md:grid-cols-2">
			{#each cases as item (item.title)}
				<article class="flex flex-col gap-6 bg-paper p-8">
					<h2 class="text-2xl leading-tight">{item.title}</h2>
					<p class="text-lg">{item.problem}</p>
					<p class="mt-auto text-lg"><span class="block label">How we help</span>{item.help}</p>
				</article>
			{/each}
		</div>

		<a href={contact.booking} class="pill pill-solid mt-14">Book a 30-min call</a>
	</div>
</main>
