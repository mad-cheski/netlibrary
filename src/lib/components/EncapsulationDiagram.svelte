<script lang="ts">
	import type { Citation, LayerId } from '#lib/content/types.ts';
	import Diagram from './Diagram.svelte';

	interface Part {
		label: string;
		size: string;
		/** Omit for payload that belongs to no layer covered here. */
		layer?: LayerId;
		grow?: number;
	}

	interface Props {
		parts: Part[];
		caption: string;
		cites: Citation[];
	}

	let { parts, caption, cites }: Props = $props();
</script>

<Diagram {caption} {cites} minWidth="36rem">
	<ol>
		{#each parts as part, i (i)}
			<li data-layer={part.layer} style:flex-grow={part.grow ?? 1}>
				<strong>{part.label}</strong>
				<span>{part.size}</span>
			</li>
		{/each}
	</ol>
</Diagram>

<style>
	ol {
		display: flex;
		gap: 3px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		flex-basis: 0;
		align-content: center;
		padding: 0.8rem 0.9rem;
		background: var(--ink-soft);
		color: var(--sheet);
		line-height: 1.3;
	}

	li[data-layer] {
		background: var(--wire);
	}

	span {
		font-size: var(--text-small);
	}
</style>
