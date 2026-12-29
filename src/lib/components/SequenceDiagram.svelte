<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import Diagram from './Diagram.svelte';
	import LinkedText from './LinkedText.svelte';
	import { nextStep, stepDuration } from './step-player.ts';

	interface Step {
		from: 'left' | 'right';
		message: string;
		/** Plain explanation of what happens at this step. */
		note: string;
		/** Stops the arrow midway: the packet does not reach the other side. */
		stopped?: boolean;
		/** State of each side after this step. Leave out the right one if it has none. */
		states?: [left: string, right?: string];
	}

	interface Props {
		left: string;
		right: string;
		steps: Step[];
		/** Read aloud before each state, if it is not the state of the side itself. One per side, or one for both. */
		stateLabel?: string | [left: string, right: string];
		caption: string;
		cites: Citation[];
	}

	let { left, right, steps, stateLabel, caption, cites }: Props = $props();

	const stateLabels = $derived(
		Array.isArray(stateLabel)
			? stateLabel
			: [left, right].map((side) => stateLabel ?? `${side} is now in state`)
	);

	/** The step being shown, or undefined for the whole diagram. */
	let current = $state<number>();
	let playing = $state(false);
	let playButton = $state<HTMLButtonElement>();

	function advance() {
		current = nextStep(current, steps.length);
		if (current === undefined) playing = false;
	}

	function togglePlaying() {
		playing = !playing;
		if (current === undefined) advance();
	}

	function showNext() {
		playing = false;
		advance();
		// The button that was pressed goes away at the end. Without this, keyboard users would lose their place.
		if (current === undefined) playButton?.focus();
	}

	$effect(() => {
		if (!playing || current === undefined) return;
		const { message, note } = steps[current];
		const timer = setTimeout(advance, stepDuration(`${message} ${note}`));
		return () => clearTimeout(timer);
	});
</script>

<Diagram {caption} {cites}>
	{#if steps.length > 1}
		<div class="controls">
			<button type="button" bind:this={playButton} onclick={togglePlaying}>
				{#if playing}Pause{:else if current === undefined}Play step by step{:else}Continue{/if}
			</button>
			{#if current !== undefined}
				<button type="button" onclick={showNext}>{current === steps.length - 1 ? 'Show all' : 'Next step'}</button>
				<span>{current + 1} of {steps.length}</span>
			{/if}
		</div>
	{/if}
	<div class="heads" aria-hidden="true">
		<span>{left}</span>
		<span>{right}</span>
	</div>
	<ol>
		{#each steps as step, i (i)}
			<li
				class={[step.from, step.stopped && 'stopped', current === i && 'now', current !== undefined && i > current && 'ahead']}
				aria-current={current === i ? 'step' : undefined}
			>
				<span class="visually-hidden">From {step.from === 'left' ? left : right}:</span>
				<strong><LinkedText text={step.message} /></strong>
				<span class="arrow" aria-hidden="true"></span>
				<span class="note"><LinkedText text={step.note} /></span>
				{#if step.states}
					<span class="states">
						{#each step.states as state, side (side)}
							<span>
								<span class="visually-hidden">{stateLabels[side]}</span>
								<LinkedText text={state ?? ''} />
							</span>
						{/each}
					</span>
				{/if}
			</li>
		{/each}
	</ol>
</Diagram>

<style>
	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		margin-bottom: 1.1rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	button {
		padding: 0.25rem 0.8rem;
		border: 2px solid var(--ink);
		border-radius: 0;
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	button:hover {
		background: var(--ink);
		color: var(--sheet);
	}

	.heads {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
	}

	.heads span {
		max-width: 45%;
		padding: 0.45rem 0.9rem;
		background: var(--ink);
		color: var(--sheet);
		font-weight: 700;
		line-height: 1.25;
	}

	ol {
		margin: 0 1.5rem;
		padding: 0.75rem 0;
		border-inline: 3px solid var(--ink);
		list-style: none;
	}

	li {
		display: grid;
		gap: 0.35rem;
		padding: 0.8rem 0;
		text-align: center;
	}

	/* Keeps its place, so that the diagram does not change size while it plays. */
	.ahead {
		opacity: 0.12;
	}

	.now {
		background: var(--sheet);
	}

	li strong,
	.note {
		padding-inline: 1rem;
	}

	.note {
		color: var(--ink-soft);
		font-size: var(--text-small);
		line-height: 1.4;
	}

	.states {
		display: flex;
		justify-content: space-between;
		gap: 0.75rem;
		margin-top: 0.2rem;
	}

	/* Touches the vertical line of the side it describes. */
	.states > span {
		padding: 0.2rem 0.6rem;
		background: var(--wire-tint);
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 600;
		line-height: 1.4;
	}

	.arrow {
		position: relative;
		height: 3px;
		margin-block: 0.35rem;
		background: var(--wire);
	}

	.arrow::after {
		content: '';
		position: absolute;
		top: 50%;
		width: 14px;
		height: 16px;
		background: var(--wire);
		translate: 0 -50%;
	}

	.left .arrow::after {
		right: 0;
		clip-path: polygon(0 0, 100% 50%, 0 100%);
	}

	.right .arrow::after {
		left: 0;
		clip-path: polygon(100% 0, 0 50%, 100% 100%);
	}

	.stopped .arrow {
		width: 55%;
	}

	.right.stopped .arrow {
		margin-left: 45%;
	}

	.stopped .arrow::after {
		width: 4px;
		height: 22px;
		clip-path: none;
	}

	/* The packet on its way. */
	.now .arrow::before {
		content: '';
		position: absolute;
		top: 50%;
		z-index: 1;
		width: 26px;
		height: 18px;
		border: 3px solid var(--sheet);
		background: var(--ink);
		translate: 0 -50%;
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		li {
			transition: opacity 0.3s;
		}

		.now .arrow::before {
			animation: cross 1.4s ease-in-out;
		}

		.now.right .arrow::before {
			animation-direction: reverse;
		}
	}

	@keyframes cross {
		from {
			left: 0;
			opacity: 1;
		}

		to {
			left: calc(100% - 26px);
			opacity: 1;
		}
	}

	/* On paper there is nothing to play, and every step has to be visible. */
	@media print {
		.controls {
			display: none;
		}

		.ahead {
			opacity: 1;
		}
	}
</style>
