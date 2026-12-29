<script lang="ts">
	import type { Snippet } from 'svelte';
	import Wire from './Wire.svelte';

	interface Props {
		title: string;
		subtitle?: string;
		summary: string;
		striped?: boolean;
		/** The facts, each one a <div> with <dt> and <dd>. */
		children: Snippet;
	}

	let { title, subtitle, summary, striped = false, children }: Props = $props();
</script>

<header>
	<Wire {striped} />
	<h1>{title}</h1>
	{#if subtitle && subtitle !== title}<p class="subtitle">{subtitle}</p>{/if}
	<p class="summary">{summary}</p>
	<dl>{@render children()}</dl>
</header>

<style>
	header {
		display: grid;
		gap: 0.75rem;
		padding-block: 0.5rem 3rem;
	}

	h1 {
		margin-top: 1.25rem;
		font-size: clamp(3rem, 2rem + 5vw, 5.5rem);
		line-height: 0.95;
	}

	.subtitle {
		color: var(--ink-soft);
		font-size: var(--text-lead);
	}

	.summary {
		max-width: 46ch;
		font-size: 1.45rem;
		line-height: 1.4;
	}

	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 2.75rem;
		margin: 0.75rem 0 0;
	}

	dl :global(dt) {
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	dl :global(dd) {
		margin: 0;
		font-weight: 650;
	}
</style>
