<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only #anchor and mailto links */
	import User from '@lucide/svelte/icons/user';
	import ContactForm from '#lib/components/ContactForm.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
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

<svelte:head>
	<title>The Dojolab | AI-ready frontend modernization</title>
	<meta
		name="description"
		content="Founder-led, AI-ready frontend modernization for enterprise and government: quality, speed, security, performance and accessibility. Based in Belgium."
	/>
	<meta name="theme-color" content="#f0fb29" />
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
			href={contact.booking}
			action="Book a 30-min call"
		>
			<p>Let's face it, frontend is a fast-paced world.</p>
			<p>
				Because of AI, the pace for quality and secure applications is accelerating every day. But
				can your team, agents and developers keep up without risking becoming legacy, burning out or
				causing AI slop?
			</p>
		</SectionHeader>

		<div class="grid-lines lg:grid-cols-3">
			<div class="dots bg-paper p-8">
				<h3 class="text-xl">Start at the front door</h3>
				<p class="mt-4">
					Industries and businesses are encouraged to modernize in a world where AI-assisted attacks
					are a serious threat, but don't have the time, means or know-how to take on the complete
					SDLC. So why not start with the frontend, the front door of web applications?
				</p>
			</div>
			<div class="dots bg-acid p-8">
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
		<ul class="mt-6 border-t border-ink">
			{#each topics as topic, index (topic.name)}
				<li class="flex items-center gap-6 border-b border-ink py-5 md:gap-24">
					<span class="label" aria-hidden="true">
						■ {String(index + 1).padStart(2, '0')}
					</span>
					<span class="flex items-center gap-4">
						<topic.icon class="size-7 shrink-0" strokeWidth={1.25} />
						<span class="text-xl font-medium tracking-[-0.0625em] md:text-2xl">{topic.name}</span>
					</span>
				</li>
			{/each}
		</ul>
	</section>

	<Ticker />

	<section class="bg-ink text-acid">
		<div class="wrap py-20 md:py-28">
			<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">
				You're not just paying for code. You're paying for confidence.
			</h2>
			<p class="mt-8 max-w-2xl text-lg md:text-xl">
				With an expert in charge, you get assurance. Offload the work and the stress, and get peace
				of mind in return, with delivery and quality you can rely on.
			</p>
		</div>
	</section>

	<!-- Negative margin cancels most of the top padding, so it lands like the other sections -->
	<section id="engagements" class="wrap -scroll-mt-12 py-20 md:-scroll-mt-20 md:py-28">
		<SectionHeader
			label="Engagements"
			title="Our engagements"
			href={contact.rfp}
			action="Submit your RFP"
		>
			<p>Expert work, without the overhead.</p>
		</SectionHeader>

		<h3 class="mb-6 text-2xl">Pick your move</h3>
		<ul class="grid-lines mb-14">
			{#each engagements as engagement (engagement.id)}
				<li>
					<a
						href="#{engagement.id}"
						class="flex flex-col gap-2 bg-paper px-6 py-5 hover:bg-acid sm:flex-row sm:items-center sm:justify-between md:px-10"
					>
						<span class="text-lg">{engagement.situation}</span>
						<span class="shrink-0 label">{engagement.name} <span aria-hidden="true">→</span></span>
					</a>
				</li>
			{/each}
		</ul>

		<div class="space-y-10">
			{#each engagements as engagement, index (engagement.id)}
				<article id={engagement.id} class="grid scroll-mt-8 border border-ink lg:grid-cols-2">
					<div class="dots border-b border-ink p-8 md:p-10 lg:border-r lg:border-b-0">
						<p class="flex flex-wrap items-center gap-3 label">
							<span aria-hidden="true">■ 0{index + 1}</span>
							{#if engagement.note}
								<span class="rounded-sm bg-ink px-2 py-1 text-acid">{engagement.note}</span>
							{/if}
						</p>
						<engagement.icon class="mt-8 size-10" strokeWidth={1.25} />
						<h3 class="mt-4 text-[2rem]">{engagement.name}</h3>
						<p class="mt-6 max-w-xl text-lg">{engagement.summary}</p>
					</div>
					<dl class="divide-y divide-ink">
						{#each [['How long', engagement.duration], ['What it costs', engagement.investment], ['What you get', engagement.deliverable], ['Made for', engagement.audience]] as [term, detail] (term)}
							<div class="grid gap-2 p-6 sm:grid-cols-[9rem_1fr] md:px-10">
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
				<div class={['dots p-8 md:p-12', index === 0 ? 'bg-acid' : 'bg-paper']}>
					<option.icon class="mb-8 size-10" strokeWidth={1.25} />
					<h3 class="text-2xl">{option.title}</h3>
					<p class="mt-4 max-w-md text-lg">{option.text}</p>
				</div>
			{/each}
		</div>
	</section>

	<section id="sectors" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label="Sectors" title="Sectors we focus on">
			<p>Any place where the data is sacred and the bar is high!</p>
		</SectionHeader>
		<ul class="grid-lines">
			{#each sectors as sector (sector.name)}
				<li
					class="flex items-center justify-between gap-4 bg-paper px-6 py-8 text-2xl font-medium tracking-[-0.0625em] hover:bg-acid md:px-10"
				>
					<span>
						{sector.name}
						<span class="mt-2 block text-base font-normal tracking-normal">{sector.useCase}</span>
					</span>
					<sector.icon class="size-8 shrink-0" strokeWidth={1.25} />
				</li>
			{/each}
		</ul>
	</section>

	<section id="founder" class="wrap scroll-mt-8 pb-20 md:pb-28">
		<SectionHeader label="Founder" title="About Vuong Ha" />
		<div class="grid gap-14 lg:grid-cols-[3fr_2fr]">
			<div class="space-y-5 text-lg">
				<p>
					Vuong is a passionate tech enthusiast with frontend specialization. He brings deep UX
					expertise, hands-on coding skills and more than 15 years of experience.
				</p>
				<p>
					He is currently a frontend Technical Expert and design authority, leading frontend
					innovation company-wide. As a forward deployed engineer, he works closely with teams and
					users and has a deep understanding of all aspects of the SDLC.
				</p>
				<p>
					He specializes in frontend modernization, agentic coding and making codebases AI-ready. He
					puts AI agents to work to deliver faster, without settling for AI slop. As a public
					speaker, he talked at Techorama 2025 about frontend accelerators and at Techorama 2026
					about agent-ready frontends.
				</p>
			</div>
			{#if founderPhoto}
				<img
					src={founderPhoto}
					alt="Vuong Ha"
					class="aspect-4/5 w-full border border-ink object-cover"
				/>
			{:else}
				<div
					class="dots flex aspect-4/5 w-full flex-col items-center justify-center gap-4 border border-ink bg-acid"
				>
					<User class="size-16" strokeWidth={1.25} />
					<p class="label">Photo of Vuong</p>
				</div>
			{/if}
		</div>
	</section>

	<section id="contact" class="dots bg-ink text-acid">
		<div class="wrap grid gap-16 py-24 md:py-32 lg:grid-cols-2">
			<div class="bg-ink">
				<h2 class="max-w-3xl text-[2.5rem] leading-[1.15]">
					Let's talk. Or just throw your RFP at us.
				</h2>
				<p class="mt-8 max-w-2xl text-lg">
					Home base: Belgium. Playground: all of Europe. Further afield? Just ask. References are
					available during a call.
				</p>
				<div class="mt-12 flex flex-col gap-4 sm:flex-row">
					<a
						href={contact.booking}
						class="pill pill-outline !border-acid focus-visible:outline-acid"
					>
						Book a 30-min call
					</a>
					<a
						href={contact.rfp}
						class="pill !border-acid hover:bg-acid hover:text-ink focus-visible:outline-acid"
					>
						Submit your RFP
					</a>
				</div>
			</div>
			<ContactForm />
		</div>
	</section>
</main>
