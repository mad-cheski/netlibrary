<script lang="ts">
	import { plainText } from '#lib/content/linked-text.ts';
	import { useText } from '#lib/i18n/context.ts';
	import { nextStep, stepDuration } from './step-player.ts';

	interface Props {
		/** The text of each step, read aloud when the step is shown. */
		steps: string[];
		/** How long each step stays, in milliseconds. By default, as long as its text takes to read. */
		durations?: number[];
		/** The step being shown, or undefined for the whole diagram. */
		current?: number;
	}

	let { steps, durations = steps.map(stepDuration), current = $bindable() }: Props = $props();
	const t = useText();

	let playing = $state(false);
	/** Stopped halfway through a step, so its movement stops too. */
	let paused = $state(false);
	let controls = $state<HTMLDivElement>();
	let playButton = $state<HTMLButtonElement>();
	let nextButton = $state<HTMLButtonElement>();

	/** Time left in the current step, so that a pause does not start it over. */
	let remaining = 0;
	let startedAt = 0;

	function advance() {
		// The next button goes away at the end. Without this, keyboard users would lose their place.
		const hadFocus = document.activeElement === nextButton;
		current = nextStep(current, steps.length);
		paused = false;
		if (current !== undefined) {
			remaining = durations[current];
			return;
		}
		playing = false;
		if (hadFocus) playButton?.focus();
	}

	function pause() {
		remaining = Math.max(0, remaining - (performance.now() - startedAt));
		playing = false;
		paused = true;
	}

	function play() {
		if (current === undefined) advance();
		playing = true;
		paused = false;
	}

	function showNext() {
		playing = false;
		advance();
	}

	$effect(() => {
		if (!playing || current === undefined) return;
		startedAt = performance.now();
		const timer = setTimeout(advance, remaining);
		return () => clearTimeout(timer);
	});

	// A drawing wider than the screen scrolls sideways to the part that the step is about.
	$effect(() => {
		const drawing = controls?.closest('.drawing');
		if (!drawing || current === undefined) return;
		const part = drawing.querySelector('[data-follow]');
		if (!part) return;
		const margin = parseFloat(getComputedStyle(drawing).paddingLeft);
		const offset = part.getBoundingClientRect().left - drawing.getBoundingClientRect().left;
		drawing.scrollTo({ left: drawing.scrollLeft + offset - margin });
	});
</script>

<div class={['controls', paused && 'paused']} bind:this={controls}>
	<button type="button" bind:this={playButton} onclick={playing ? pause : play}>
		{playing ? t('Pause') : current === undefined ? t('Play step by step') : t('Continue')}
	</button>
	{#if current !== undefined}
		<button type="button" bind:this={nextButton} onclick={showNext}>
			{current === steps.length - 1 ? t('Finish') : t('Next step')}
		</button>
	{/if}
	<span role="status">
		{#if current !== undefined}
			{t('{current} of {count}', { current: current + 1, count: steps.length })}<span class="visually-hidden">: {plainText(steps[current])}</span>
		{/if}
	</span>
</div>

<style>
	/* Stays in view when a wide drawing scrolls sideways. */
	.controls {
		display: flex;
		position: sticky;
		left: 0;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		width: fit-content;
		max-width: calc(100vw - 4rem);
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

	/* Steps that come later keep their place, so that the diagram does not change size while it plays. */
	:global([data-step='ahead']) {
		opacity: 0.12;
	}

	.paused ~ :global(*),
	.paused ~ :global(* *),
	.paused ~ :global(* *::before) {
		animation-play-state: paused !important;
	}

	@media (prefers-reduced-motion: no-preference) {
		:global([data-step]) {
			transition: opacity 0.3s;
		}
	}

	/* Without JavaScript the buttons would do nothing. */
	@media (scripting: none) {
		.controls {
			display: none;
		}
	}

	/* On paper there is nothing to play, and every step has to be visible. */
	@media print {
		.controls {
			display: none;
		}

		:global([data-step='ahead']) {
			opacity: 1;
		}
	}
</style>
