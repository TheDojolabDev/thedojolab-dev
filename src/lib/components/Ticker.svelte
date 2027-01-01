<script lang="ts">
	import { page } from '$app/state';
	import { messages, toLocale } from '#lib/i18n/index.ts';
	import { tools } from '#lib/content.ts';

	let paused = $state(false);

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
</script>

<div class={['flex items-center bg-brand py-8 text-white', { paused }]}>
	<div class="flex-1 overflow-hidden">
		<div class="track flex w-max">
			<!-- The copies only exist to make the loop seamless -->
			{#each [0, 1, 2, 3] as copy (copy)}
				<ul class={['flex', { copy: copy > 0 }]} aria-label={t.ticker.label} aria-hidden={copy > 0}>
					{#each tools as tool (tool.title)}
						<li class="flex items-center gap-3 px-8 text-xl font-semibold whitespace-nowrap">
							{#if tool.path}
								<svg viewBox="0 0 24 24" class="size-8 fill-current" aria-hidden="true">
									<path d={tool.path} />
								</svg>
							{:else}
								<img src={tool.src} alt="" class="size-8 brightness-0 invert" />
							{/if}
							{tool.title}
						</li>
					{/each}
				</ul>
			{/each}
		</div>
	</div>
	<button
		type="button"
		class="toggle mx-3 size-10 shrink-0 cursor-pointer rounded-full border border-current font-mono text-xs"
		aria-label={paused ? t.ticker.play : t.ticker.pause}
		onclick={() => (paused = !paused)}
	>
		<span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
	</button>
</div>

<style>
	.track {
		animation: scroll 85s linear infinite;
	}

	.paused .track {
		animation-play-state: paused;
	}

	@keyframes scroll {
		to {
			transform: translateX(-25%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.track {
			animation: none;
			width: auto;
		}

		.track ul {
			flex-wrap: wrap;
			row-gap: 1rem;
		}

		.track .copy,
		.toggle {
			display: none;
		}
	}
</style>
