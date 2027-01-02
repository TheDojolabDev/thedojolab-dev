<script lang="ts">
	import { page } from '$app/state';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import Hero from '#lib/components/Hero.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Ticker from '#lib/components/Ticker.svelte';
	import {
		engagements,
		founderPhoto,
		maintenance,
		pillars,
		sectors,
		topics,
		contact
	} from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
</script>

<Seo {...t.seo.home} />

<svelte:head>
	<meta name="theme-color" content="#006ed0" />
</svelte:head>

<main id="main" tabindex="-1">
	<Hero />

	<section class="wrap py-20 md:py-28" aria-label={t.pillarsLabel}>
		<ul class="grid-lines sm:grid-cols-2 lg:grid-cols-4">
			{#each pillars as pillar (pillar.key)}
				<li class="bg-paper p-8">
					<pillar.icon class="mb-8 size-10" strokeWidth={1.25} />
					<h2 class="text-2xl leading-tight">{t.pillars[pillar.key].title}</h2>
					<p class="mt-4">{t.pillars[pillar.key].text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section id="introduction" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader
			label={t.nav.introduction}
			title={t.intro.title}
			href={localize('/cases', locale)}
			action={t.intro.allCases}
		>
			<p>{t.intro.lead}</p>
			<p>{t.intro.question}</p>
		</SectionHeader>

		<div class="grid-lines lg:grid-cols-3">
			<div class="dots bg-paper p-8">
				<h3 class="text-xl">{t.intro.cards.start.title}</h3>
				<p class="mt-4">{t.intro.cards.start.text}</p>
			</div>
			<div class="dots bg-brand p-8 text-white">
				<h3 class="text-xl">{t.intro.cards.results.title}</h3>
				<p class="mt-4">{t.intro.cards.results.text}</p>
			</div>
			<div class="dots bg-paper p-8">
				<h3 class="text-xl">{t.intro.cards.developers.title}</h3>
				<p class="mt-4">{t.intro.cards.developers.text}</p>
			</div>
		</div>

		<p class="mt-16 text-lg">{t.intro.topicsLead}</p>
		<!-- Compact tags on phones, two columns of rows from md -->
		<ul
			class="mt-6 flex flex-wrap gap-2 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-0 md:border-t md:border-ink"
		>
			{#each topics as topic, index (topic.key)}
				<li
					class="flex items-center gap-2 rounded-full border border-ink px-4 py-2 md:gap-6 md:rounded-none md:border-0 md:border-b md:px-0 md:py-4"
				>
					<span class="hidden label md:inline" aria-hidden="true">
						■ {String(index + 1).padStart(2, '0')}
					</span>
					<topic.icon class="size-4 shrink-0 md:size-6" strokeWidth={1.25} />
					<span class="text-sm md:text-lg md:font-medium md:tracking-[-0.0625em]">
						{t.topics[topic.key]}
					</span>
				</li>
			{/each}
		</ul>
	</section>

	<Ticker />

	<!-- Negative margin cancels most of the top padding, so it lands like the other sections -->
	<section id="engagements" class="wrap -scroll-mt-12 py-20 md:-scroll-mt-20 md:py-28">
		<SectionHeader
			label={t.nav.engagements}
			title={t.engagementsSection.title}
			href={localize('/contact', locale)}
			action={t.rfp}
		>
			<p>{t.engagementsSection.lead}</p>
		</SectionHeader>

		<div class="space-y-10">
			{#each engagements as engagement, index (engagement.id)}
				{const text = $derived(t.engagements[engagement.id])}
				<article
					id={engagement.id}
					class={[
						'grid scroll-mt-8 overflow-hidden rounded-sm border border-ink lg:grid-cols-2',
						engagement.featured &&
							'border-2 bg-brand text-white shadow-[8px_8px_0_var(--color-ink)]'
					]}
				>
					<div
						class={[
							'border-b border-ink p-8 md:p-10 lg:border-r lg:border-b-0',
							!engagement.featured && 'dots'
						]}
					>
						<p class="flex flex-wrap items-center gap-3 label">
							<span aria-hidden="true">■ 0{index + 1}</span>
							<span>{text.situation}</span>
						</p>
						{#if engagement.featured || text.note}
							<p class="mt-3 flex flex-wrap gap-3 label">
								{#if engagement.featured}
									<span class="rounded-sm bg-ink px-2 py-1 text-white">
										{t.engagementsSection.mainOffer}
									</span>
								{/if}
								{#if text.note}
									<span class="rounded-sm border border-current px-2 py-1">{text.note}</span>
								{/if}
							</p>
						{/if}
						<h3 class="mt-6 flex items-center gap-3 text-[2rem]">
							<engagement.icon class="size-8 shrink-0" strokeWidth={1.25} />
							{engagement.name}
						</h3>
						<p class="mt-4 max-w-xl text-lg">{text.summary}</p>
					</div>
					<dl class="divide-y divide-ink">
						{#each [[t.engagementsSection.duration, text.duration], [t.engagementsSection.investment, text.investment], [t.engagementsSection.deliverable, text.deliverable], [t.engagementsSection.audience, text.audience]] as [term, detail] (term)}
							<div class="grid gap-2 px-8 py-5 sm:grid-cols-[9rem_1fr] md:px-10">
								<dt class="label">{term}</dt>
								<dd>{detail}</dd>
							</div>
						{/each}
					</dl>
				</article>
			{/each}
		</div>
	</section>

	<section id="software-factory" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label={t.nav.softwareFactory} title={t.factory.title} />
		<div class="grid-lines md:grid-cols-2">
			{#each maintenance as option, index (option.key)}
				<div class={['dots p-8 md:p-12', index === 0 ? 'bg-brand text-white' : 'bg-paper']}>
					<option.icon class="mb-8 size-10" strokeWidth={1.25} />
					<h3 class="text-2xl">{t.maintenance[option.key].title}</h3>
					<p class="mt-4 max-w-md text-lg">{t.maintenance[option.key].text}</p>
				</div>
			{/each}
		</div>
	</section>

	<section id="sectors" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label={t.nav.sectors} title={t.sectorsSection.title}>
			<p>{t.sectorsSection.lead}</p>
		</SectionHeader>
		<ul class="flex flex-wrap gap-3">
			{#each sectors as sector (sector.key)}
				<li class="flex items-center gap-3 rounded-full border border-ink px-5 py-3">
					<sector.icon class="size-5 shrink-0" strokeWidth={1.5} />
					<h3 class="text-lg">{t.sectors[sector.key]}</h3>
				</li>
			{/each}
		</ul>
	</section>

	<section id="founder" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label={t.nav.founder} title={t.founder.title}>
			<p class="label">
				Technical Expert Frontend Technologies / Design Authority / Forward Deployed Engineer
			</p>
		</SectionHeader>
		<div class="grid gap-14 lg:grid-cols-[3fr_2fr]">
			<div class="space-y-5 text-lg">
				{#each t.founder.paragraphs as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</div>
			<img
				src={founderPhoto}
				alt={t.founder.photoAlt}
				loading="lazy"
				class="aspect-2/3 w-full self-start border border-ink object-cover"
			/>
		</div>
	</section>

	<section id="contact" class="dots bg-ink text-white">
		<div class="wrap py-24 md:py-32">
			<div class="max-w-4xl bg-ink">
				<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">{t.cta.title}</h2>
				<p class="mt-8 max-w-2xl text-lg">
					{t.cta.text}
				</p>
				<div class="mt-12 flex flex-col gap-4 sm:flex-row">
					<a href={contact.booking} target="_blank" rel="noopener" class="pill pill-light">
						{t.book}
					</a>
					<a href={localize('/contact', locale)} class="pill pill-ghost">{t.rfp}</a>
					<a
						href={localize('/contact', locale)}
						class="self-center px-4 py-3 label underline underline-offset-8 hover:decoration-2 focus-visible:outline-white"
					>
						{t.sendMessage}
					</a>
				</div>
			</div>
		</div>
	</section>
</main>
