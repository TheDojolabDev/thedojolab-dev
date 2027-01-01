<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { contact, faqs, workflow } from '#lib/content.ts';
</script>

<Seo
	title="How we work | The Dojolab"
	description="From taking stock and UX workshops to contract-first, agent-assisted builds and business sign-off: how The Dojolab modernizes frontends."
/>

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">How we work</h1>
		<p class="mt-8 max-w-2xl text-lg md:text-xl">
			We work transparently. You see and test the result early, and you decide when it is complete.
		</p>

		<div class="grid-lines mt-14 md:grid-cols-2">
			<div class="bg-paper p-8">
				<h2 class="text-2xl">What we need from you</h2>
				<p class="mt-3 text-lg">
					A product owner who can make decisions, access to your code and tools, and people for
					workshops and testing.
				</p>
			</div>
			<div class="bg-paper p-8">
				<h2 class="text-2xl">How we keep you posted</h2>
				<p class="mt-3 text-lg">
					A demo every two weeks and a shared backlog, so you always know the progress.
				</p>
			</div>
		</div>

		<!-- Timeline: the line is the list's left border, each phase puts a dot on it -->
		<ol class="mt-20 ml-3 border-l-2 border-ink">
			{#each workflow as phase (phase.title)}
				<li class="relative pb-16 pl-8 last:pb-0 md:pl-14">
					<span
						class="absolute top-0 -left-[13px] size-6 rounded-full border-4 border-paper bg-brand ring-2 ring-ink"
						aria-hidden="true"
					></span>
					<p class="label">{phase.label}</p>
					<div class="mt-3 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
						<div>
							<h2 class="heading">{phase.title}</h2>
							<p class="mt-4 max-w-xl text-lg">{phase.summary}</p>
							<ul class="mt-6 flex flex-wrap gap-2">
								{#each phase.steps as step (step.name)}
									<li class="flex items-center gap-2 rounded-full border border-ink px-4 py-2">
										<step.icon class="size-4 shrink-0" strokeWidth={1.5} />
										<span class="text-sm">{step.name}</span>
									</li>
								{/each}
							</ul>
						</div>
						<dl class="space-y-4 self-start border border-ink p-6">
							<div>
								<dt class="label">What you get</dt>
								<dd class="mt-1">{phase.get}</dd>
							</div>
							<div>
								<dt class="label">How long</dt>
								<dd class="mt-1">{phase.timing}</dd>
							</div>
						</dl>
					</div>
				</li>
			{/each}
		</ol>

		<section id="faq" class="mt-20 scroll-mt-8">
			<SectionHeader label="FAQ" title="Frequently asked questions" />
			<div class="grid-lines">
				{#each faqs as faq (faq.question)}
					<details class="group bg-paper">
						<summary
							class="flex cursor-pointer list-none items-center justify-between gap-6 px-8 py-6 [&::-webkit-details-marker]:hidden"
						>
							<h3 class="text-xl leading-tight md:text-2xl">{faq.question}</h3>
							<span class="font-mono text-2xl group-open:rotate-45" aria-hidden="true">+</span>
						</summary>
						<p class="max-w-2xl px-8 pb-6 text-lg">{faq.answer}</p>
					</details>
				{/each}
			</div>
		</section>
	</div>

	<section class="bg-ink text-white">
		<div class="wrap py-20 md:py-28">
			<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">Would you like to work with us?</h2>
			<div class="mt-12 flex flex-col gap-4 sm:flex-row">
				<a
					href={contact.booking}
					class="pill pill-outline !border-white focus-visible:outline-white"
				>
					Book a 30-min call
				</a>
				<a
					href="/contact"
					class="pill !border-white hover:bg-white hover:text-ink focus-visible:outline-white"
				>
					Send a message
				</a>
			</div>
		</div>
	</section>
</main>
