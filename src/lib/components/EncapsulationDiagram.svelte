<script lang="ts">
	import type { Citation, LayerId } from '#lib/content/types.ts';
	import Diagram from './Diagram.svelte';
	import StepControls from './StepControls.svelte';
	import { stepState } from './step-player.ts';

	interface Part {
		label: string;
		size: string;
		/** Omit for payload that belongs to no layer covered here. */
		layer?: LayerId;
		grow?: number;
	}

	interface Props {
		parts: Part[];
		/** The parts follow each other in time, so the reader can play them. */
		timeline?: boolean;
		caption: string;
		cites: Citation[];
	}

	let { parts, timeline = false, caption, cites }: Props = $props();

	/** How long a part of normal size takes to fill. Longer ones take longer, as in the drawing. */
	const PART_MS = 1600;

	let current = $state<number>();
	const durations = $derived(parts.map(({ grow = 1 }) => grow * PART_MS));
</script>

<Diagram {caption} {cites} minWidth="36rem">
	{#if timeline}<StepControls steps={parts.map(({ label, size }) => `${label}, ${size}`)} {durations} bind:current />{/if}
	<ol>
		{#each parts as part, i (i)}
			<li
				data-layer={part.layer}
				data-step={stepState(current, i)}
				aria-current={current === i ? 'step' : undefined}
				data-follow={current === i || undefined}
				style:flex-grow={part.grow ?? 1}
				style:--duration="{durations[i]}ms"
			>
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

	@media (prefers-reduced-motion: no-preference) {
		[data-step='now'] {
			animation: fill var(--duration) linear;
		}
	}

	@keyframes fill {
		from {
			clip-path: inset(0 100% 0 0);
		}

		to {
			clip-path: inset(0);
		}
	}
</style>
