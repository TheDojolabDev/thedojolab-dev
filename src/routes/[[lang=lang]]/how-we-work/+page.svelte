<script lang="ts">
	import { page } from '$app/state';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { workflow, contact } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
</script>

<Seo {...t.seo.howWeWork} />

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">{t.how.title}</h1>
		<p class="mt-8 max-w-2xl text-lg md:text-xl">
			{t.how.lead}
		</p>

		<div class="grid-lines mt-14 md:grid-cols-2">
			<div class="bg-paper p-8">
				<h2 class="text-2xl">{t.how.needTitle}</h2>
				<p class="mt-3 text-lg">
					{t.how.needText}
				</p>
			</div>
			<div class="bg-paper p-8">
				<h2 class="text-2xl">{t.how.postedTitle}</h2>
				<p class="mt-3 text-lg">
					{t.how.postedText}
				</p>
			</div>
		</div>

		<!-- Timeline: the line is the list's left border, each phase puts a dot on it -->
		<ol class="mt-20 ml-3 border-l-2 border-ink">
			{#each workflow as phase (phase.key)}
				{const text = $derived(t.workflow[phase.key])}
				<li class="relative pb-16 pl-8 last:pb-0 md:pl-14">
					<span
						class="absolute top-0 -left-[13px] size-6 rounded-full border-4 border-paper bg-brand ring-2 ring-ink"
						aria-hidden="true"
					></span>
					<p class="label">{text.label}</p>
					<div class="mt-3 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
						<div>
							<h2 class="heading">{text.title}</h2>
							<p class="mt-4 max-w-xl text-lg">{text.summary}</p>
							<ul class="mt-6 flex flex-wrap gap-2">
								{#each phase.steps as step (step.key)}
									<li class="flex items-center gap-2 rounded-full border border-ink px-4 py-2">
										<step.icon class="size-4 shrink-0" strokeWidth={1.5} />
										<span class="text-sm">{t.steps[step.key]}</span>
									</li>
								{/each}
							</ul>
						</div>
						<dl class="space-y-4 self-start rounded-sm border border-ink p-6">
							<div>
								<dt class="label">{t.how.get}</dt>
								<dd class="mt-1">{text.get}</dd>
							</div>
							<div>
								<dt class="label">{t.how.timing}</dt>
								<dd class="mt-1">{text.timing}</dd>
							</div>
						</dl>
					</div>
				</li>
			{/each}
		</ol>

		<section id="faq" class="mt-20 scroll-mt-8">
			<SectionHeader label="FAQ" title={t.how.faqTitle} />
			<div class="grid-lines">
				{#each t.faqs as faq (faq.question)}
					<details class="group bg-paper">
						<summary
							class="flex cursor-pointer list-none items-center justify-between gap-6 px-8 py-6 focus-visible:-outline-offset-4 [&::-webkit-details-marker]:hidden"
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
			<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">{t.how.ctaTitle}</h2>
			<div class="mt-12 flex flex-col gap-4 sm:flex-row">
				<a href={contact.booking} target="_blank" rel="noopener" class="pill pill-light">
					{t.book}
				</a>
				<a href={localize('/contact', locale)} class="pill pill-ghost">{t.sendMessage}</a>
			</div>
		</div>
	</section>
</main>
