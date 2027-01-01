<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import Hero from '#lib/components/Hero.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Ticker from '#lib/components/Ticker.svelte';
	import {
		contact,
		engagements,
		founderPhoto,
		maintenance,
		pillars,
		sectors,
		topics
	} from '#lib/content.ts';
</script>

<Seo
	title="The Dojolab | AI-ready frontend modernization"
	description="Founder-led, AI-ready frontend modernization for enterprise and government: quality, speed, security, performance and accessibility. Based in Belgium."
/>

<svelte:head>
	<meta name="theme-color" content="#006ed0" />
</svelte:head>

<main id="main" tabindex="-1">
	<Hero />

	<section class="wrap py-20 md:py-28" aria-label="What we stand for">
		<ul class="grid-lines sm:grid-cols-2 lg:grid-cols-4">
			{#each pillars as pillar (pillar.title)}
				<li class="bg-paper p-8">
					<pillar.icon class="mb-8 size-10" strokeWidth={1.25} />
					<h2 class="text-2xl leading-tight">{pillar.title}</h2>
					<p class="mt-4">{pillar.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section id="introduction" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader
			label="Introduction"
			title="Keeping up with frontend is a serious task"
			secondary={{ href: '/cases', action: 'See all cases' }}
			href={contact.booking}
			action="Book a 30-min call"
		>
			<p>Frontend technology changes quickly.</p>
			<p>
				AI is raising the bar for quality and security, fast. But can your team, agents and
				developers keep up without risking becoming legacy, burning out or producing low-quality AI
				code?
			</p>
		</SectionHeader>

		<div class="grid-lines lg:grid-cols-3">
			<div class="dots bg-paper p-8">
				<h3 class="text-xl">Start with the frontend</h3>
				<p class="mt-4">
					Attackers also use AI, so keeping old code is risky. Changing your whole SDLC takes time.
					Start with the frontend, the part of your web app that is exposed to users.
				</p>
			</div>
			<div class="dots bg-brand p-8 text-white">
				<h3 class="text-xl">Direct results, no data migration</h3>
				<p class="mt-4">
					Modernizing the frontend can already give you direct results without migrating your data.
					Leave your frontend to us and shift your complete focus to your core backend, data and
					infrastructure.
				</p>
			</div>
			<div class="dots bg-paper p-8">
				<h3 class="text-xl">Ready for your developers</h3>
				<p class="mt-4">
					We deliver an AI-ready frontend with an IaC repo that your in-house developers can easily
					maintain, deploy and update with the help of AI. We can also train your developers to work
					with AI agents on their new codebase.
				</p>
			</div>
		</div>

		<p class="mt-16 text-lg">We tackle serious technical topics like:</p>
		<!-- Compact tags on phones, two columns of rows from md -->
		<ul
			class="mt-6 flex flex-wrap gap-2 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-0 md:border-t md:border-ink"
		>
			{#each topics as topic, index (topic.name)}
				<li
					class="flex items-center gap-2 rounded-full border border-ink px-4 py-2 md:gap-6 md:rounded-none md:border-0 md:border-b md:px-0 md:py-4"
				>
					<span class="hidden label md:inline" aria-hidden="true">
						■ {String(index + 1).padStart(2, '0')}
					</span>
					<topic.icon class="size-4 shrink-0 md:size-6" strokeWidth={1.25} />
					<span class="text-sm md:text-lg md:font-medium md:tracking-[-0.0625em]">
						{topic.name}
					</span>
				</li>
			{/each}
		</ul>
	</section>

	<Ticker />

	<!-- Negative margin cancels most of the top padding, so it lands like the other sections -->
	<section id="engagements" class="wrap -scroll-mt-12 py-20 md:-scroll-mt-20 md:py-28">
		<SectionHeader
			label="Engagements"
			title="Our engagements"
			href={contact.rfp}
			action="Submit your RFP"
		>
			<p>Expert work with little overhead.</p>
		</SectionHeader>

		<div class="space-y-10">
			{#each engagements as engagement, index (engagement.id)}
				<article
					id={engagement.id}
					class={[
						'grid scroll-mt-8 border border-ink lg:grid-cols-2',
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
							<span>{engagement.situation}</span>
						</p>
						{#if engagement.featured || engagement.note}
							<p class="mt-3 flex flex-wrap gap-3 label">
								{#if engagement.featured}
									<span class="rounded-sm bg-ink px-2 py-1 text-white">Our main offer</span>
								{/if}
								{#if engagement.note}
									<span class="rounded-sm border border-current px-2 py-1">{engagement.note}</span>
								{/if}
							</p>
						{/if}
						<h3 class="mt-6 flex items-center gap-3 text-[2rem]">
							<engagement.icon class="size-8 shrink-0" strokeWidth={1.25} />
							{engagement.name}
						</h3>
						<p class="mt-4 max-w-xl text-lg">{engagement.summary}</p>
					</div>
					<dl class="divide-y divide-ink">
						{#each [['How long', engagement.duration], ['What it costs', engagement.investment], ['What you get', engagement.deliverable], ['Made for', engagement.audience]] as [term, detail] (term)}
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
		<SectionHeader label="Software factory" title="Looking for a maintenance contract?" />
		<div class="grid-lines md:grid-cols-2">
			{#each maintenance as option, index (option.title)}
				<div class={['dots p-8 md:p-12', index === 0 ? 'bg-brand text-white' : 'bg-paper']}>
					<option.icon class="mb-8 size-10" strokeWidth={1.25} />
					<h3 class="text-2xl">{option.title}</h3>
					<p class="mt-4 max-w-md text-lg">{option.text}</p>
				</div>
			{/each}
		</div>
	</section>

	<section id="sectors" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label="Sectors" title="Sectors we focus on">
			<p>Organizations where data protection and quality are essential.</p>
		</SectionHeader>
		<ul class="flex flex-wrap gap-3">
			{#each sectors as sector (sector.name)}
				<li class="flex items-center gap-3 rounded-full border border-ink px-5 py-3">
					<sector.icon class="size-5 shrink-0" strokeWidth={1.5} />
					<h3 class="text-lg">{sector.name}</h3>
				</li>
			{/each}
		</ul>
	</section>

	<section id="founder" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label="Founder" title="About Vuong Ha">
			<p class="label">
				Technical Expert Frontend Technologies / Design Authority / Forward Deployed Engineer
			</p>
		</SectionHeader>
		<div class="grid gap-14 lg:grid-cols-[3fr_2fr]">
			<div class="space-y-5 text-lg">
				<p>
					Vuong is a frontend specialist with a passion for tech. He brings deep UX expertise,
					hands-on coding skills and more than 15 years of experience.
				</p>
				<p>
					Today he leads frontend innovation across a large organization, working closely with teams
					and users, with a deep understanding of all aspects of the SDLC.
				</p>
				<p>
					He specializes in frontend modernization, agentic coding and making codebases AI-ready. He
					uses AI agents to deliver faster while keeping quality high. As a public speaker, he
					talked at Techorama 2025 about frontend accelerators and at Techorama 2026 about
					agent-ready frontends.
				</p>
			</div>
			<img
				src={founderPhoto}
				alt="Vuong Ha speaking on stage at Techorama"
				loading="lazy"
				class="aspect-2/3 w-full self-start border border-ink object-cover"
			/>
		</div>
	</section>

	<section id="contact" class="dots bg-ink text-white">
		<div class="wrap py-24 md:py-32">
			<div class="max-w-4xl bg-ink">
				<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">Get in touch or send us your RFP.</h2>
				<p class="mt-8 max-w-2xl text-lg">
					We are based in Belgium and work across Europe, on-site or remote. Outside Europe? Please
					ask. References are available on request.
				</p>
				<div class="mt-12 flex flex-col gap-4 sm:flex-row">
					<a
						href={contact.booking}
						class="pill pill-outline !border-white focus-visible:outline-white"
					>
						Book a 30-min call
					</a>
					<a
						href={contact.rfp}
						class="pill !border-white hover:bg-white hover:text-ink focus-visible:outline-white"
					>
						Submit your RFP
					</a>
					<a
						href="/contact"
						class="pill !border-white hover:bg-white hover:text-ink focus-visible:outline-white"
					>
						Send a message
					</a>
				</div>
			</div>
		</div>
	</section>
</main>
