<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import { segmentState, type SendWindow } from '#lib/packet/window.ts';
	import Diagram from './Diagram.svelte';
	import StepControls from './StepControls.svelte';

	interface Step extends SendWindow {
		/** What has just happened. */
		event: string;
		note: string;
	}

	interface Props {
		firstByte: number;
		segmentBytes: number;
		segments: number;
		/** The drawing shows the first one until the reader presses play. */
		steps: Step[];
		caption: string;
		cites: Citation[];
	}

	let { firstByte, segmentBytes, segments, steps, caption, cites }: Props = $props();
	const t = useText();

	const LABELS = { confirmed: 'confirmed', sent: 'sent', allowed: 'may be sent', waiting: 'must wait' } as const;

	let current = $state<number>();
	const step = $derived(steps[current ?? 0]);
	const cells = $derived(
		Array.from({ length: segments }, (_, i) => {
			const start = firstByte + i * segmentBytes;
			const end = start + segmentBytes - 1;
			return { start, end, state: segmentState(end, step) };
		})
	);
	const percent = (bytes: number) => `${(bytes / (segments * segmentBytes)) * 100}%`;
</script>

<Diagram {caption} {cites} minWidth="50rem">
	<StepControls steps={steps.map(({ event, note }) => `${event}. ${note}`)} bind:current />
	<ol class="events">
		{#each steps as { event, note }, i (i)}
			<li class={{ shown: i === (current ?? 0) }} aria-current={current === i ? 'step' : undefined}>
				<strong>{event}</strong>
				<p>{note}</p>
			</li>
		{/each}
	</ol>
	<div class={['stream', current !== undefined && 'playing']}>
		<ol class="segments">
			{#each cells as { start, end, state } (start)}
				<li class={state} data-follow={(current !== undefined && start === step.confirmed + 1) || undefined}>
					<strong>{t('{start} to {end}', { start, end })}</strong>
					<span>{t(LABELS[state])}</span>
				</li>
			{/each}
		</ol>
		<div
			class="window"
			aria-hidden="true"
			style:left={percent(step.confirmed + 1 - firstByte)}
			style:width={percent(step.limit - step.confirmed)}
		>
			<span>{t('Window')}</span>
		</div>
	</div>
</Diagram>

<style>
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* All steps share one place, so the longest one sets the height. Screen readers still find every step. */
	.events {
		display: grid;
		position: sticky;
		left: 0;
		width: fit-content;
		max-width: calc(100vw - 4rem);
		margin-bottom: 1.1rem;
	}

	.events li {
		grid-area: 1 / 1;
	}

	.events li:not(.shown) {
		opacity: 0;
	}

	.events p {
		margin: 0;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	/* Without a way to play them, all steps are listed. */
	@media print, (scripting: none) {
		.events {
			gap: 0.6rem;
		}

		.events li {
			grid-area: auto;
		}

		.events li:not(.shown) {
			opacity: 1;
		}
	}

	.stream {
		position: relative;
		padding-block: 8px 2.4rem;
	}

	.segments {
		display: flex;
	}

	.segments li {
		display: grid;
		flex: 1 1 0;
		padding: 0.8rem 0.4rem;
		border: 2px solid var(--panel);
		font-size: var(--text-small);
		line-height: 1.3;
	}

	/* A label on two lines would change the height of the diagram while it plays. */
	.segments span {
		white-space: nowrap;
	}

	.segments strong {
		font-family: var(--mono);
		font-size: 0.8rem;
	}

	.confirmed {
		background: var(--ink-soft);
		color: var(--sheet);
	}

	.sent {
		background: var(--wire);
		color: var(--sheet);
	}

	.allowed {
		background: var(--wire-tint);
	}

	.waiting {
		background: var(--sheet);
		color: var(--ink-soft);
	}

	/* The frame reaches a little above and below the segments that it lets through. */
	.window {
		position: absolute;
		top: 0;
		bottom: 1.7rem;
		border: 4px solid var(--ink);
		pointer-events: none;
	}

	.window span {
		position: absolute;
		top: calc(100% + 6px);
		left: -4px;
		font-size: var(--text-small);
		font-weight: 700;
		line-height: 1.3;
	}

	/* Only while playing, so that the window does not slide backwards at the end. */
	@media (prefers-reduced-motion: no-preference) {
		.playing li {
			transition:
				background-color 0.5s,
				color 0.5s;
		}

		.playing .window {
			transition:
				left 0.9s ease-in-out,
				width 0.9s ease-in-out;
		}
	}
</style>
