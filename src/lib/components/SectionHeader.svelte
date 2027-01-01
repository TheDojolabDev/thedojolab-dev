<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto and root-path links */
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		title: string;
		href?: string;
		action?: string;
		secondary?: { href: string; action: string };
		children?: Snippet;
	}

	let { label, title, href, action, secondary, children }: Props = $props();
</script>

<div class="flex justify-between border-b border-ink pb-4 label">
	<span>/ {label}</span>
	<span aria-hidden="true">■</span>
</div>
<div class="mt-10 mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
	<div class="max-w-3xl">
		<h2 class="heading">{title}</h2>
		{#if children}
			<div class="mt-6 max-w-xl space-y-4 text-lg">{@render children()}</div>
		{/if}
	</div>
	{#if href && action}
		<div class="flex shrink-0 flex-wrap gap-4 self-start md:self-end">
			{#if secondary}
				<a href={secondary.href} class="pill pill-outline">{secondary.action}</a>
			{/if}
			<a {href} class="pill pill-outline">{action}</a>
		</div>
	{/if}
</div>
