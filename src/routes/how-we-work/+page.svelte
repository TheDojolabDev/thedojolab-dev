<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { contact, workflow } from '#lib/content.ts';

	// Step numbers run on across the phases
	const phases = workflow.map((phase, index) => ({
		...phase,
		start: workflow.slice(0, index).reduce((sum, { steps }) => sum + steps.length, 1)
	}));
</script>

<Seo
	title="How we work | The Dojolab"
	description="From taking stock and UX workshops to contract-first, agent-assisted builds and business sign-off: how The Dojolab modernizes frontends."
/>

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">How we work</h1>
		<p class="mt-8 max-w-2xl text-lg md:text-xl">
			No black box. You see it early, you test it early, and it's not done until you say so.
		</p>

		{#each phases as phase (phase.title)}
			<section class="mt-20">
				<SectionHeader label={phase.label} title={phase.title} />
				<ol class="grid-lines" start={phase.start}>
					{#each phase.steps as step, index (step.name)}
						<li class="grid gap-4 bg-paper p-8 md:grid-cols-[5rem_18rem_1fr] md:gap-8">
							<span class="label" aria-hidden="true">
								■ {String(phase.start + index).padStart(2, '0')}
							</span>
							<h3 class="flex items-start gap-3 text-2xl">
								<step.icon class="size-7 shrink-0" strokeWidth={1.25} />
								{step.name}
							</h3>
							<p class="max-w-2xl text-lg">{step.text}</p>
						</li>
					{/each}
				</ol>
			</section>
		{/each}
	</div>

	<section class="bg-ink text-acid">
		<div class="wrap py-20 md:py-28">
			<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">Sounds like your kind of thing?</h2>
			<div class="mt-12 flex flex-col gap-4 sm:flex-row">
				<a href={contact.booking} class="pill pill-outline !border-acid focus-visible:outline-acid">
					Book a 30-min call
				</a>
				<a
					href="/contact"
					class="pill !border-acid hover:bg-acid hover:text-ink focus-visible:outline-acid"
				>
					Send a message
				</a>
			</div>
		</div>
	</section>
</main>
