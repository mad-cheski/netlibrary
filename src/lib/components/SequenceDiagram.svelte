<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import Diagram from './Diagram.svelte';
	import LinkedText from './LinkedText.svelte';
	import StepControls from './StepControls.svelte';
	import { stepState } from './step-player.ts';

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
	const t = useText();

	const stateLabels = $derived(
		Array.isArray(stateLabel)
			? stateLabel
			: [left, right].map((side) => stateLabel ?? t('{side} is now in state', { side }))
	);

	let current = $state<number>();
</script>

<Diagram {caption} {cites}>
	{#if steps.length > 1}
		<StepControls steps={steps.map(({ message, note }) => `${message}. ${note}`)} bind:current />
	{/if}
	<div class="heads" aria-hidden="true">
		<span>{left}</span>
		<span>{right}</span>
	</div>
	<ol>
		{#each steps as step, i (i)}
			<li
				class={[step.from, step.stopped && 'stopped']}
				data-step={stepState(current, i)}
				aria-current={current === i ? 'step' : undefined}
			>
				<span class="visually-hidden">{t('From {side}:', { side: step.from === 'left' ? left : right })}</span>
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

	[data-step='now'] {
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
	[data-step='now'] .arrow::before {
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
		[data-step='now'] .arrow::before {
			animation: cross 1.4s ease-in-out;
		}

		.right[data-step='now'] .arrow::before {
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
</style>
