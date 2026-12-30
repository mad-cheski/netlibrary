<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import Diagram from './Diagram.svelte';
	import LinkedText from './LinkedText.svelte';
	import StepControls from './StepControls.svelte';
	import { stepState } from './step-player.ts';

	interface Step {
		/** The server that is asked, such as "a root server". */
		asked: string;
		/** How many labels, counted from the right, this server is responsible for. The root is one. */
		known: number;
		answer: string;
		note: string;
	}

	interface Props {
		/** The full name, without the final dot. */
		name: string;
		steps: Step[];
		caption: string;
		cites: Citation[];
	}

	let { name, steps, caption, cites }: Props = $props();
	const t = useText();

	let current = $state<number>();

	/** The labels of the name, each with its dot. The last dot is the root. */
	const labels = $derived([...name.split('.').map((label, i) => (i === 0 ? label : `.${label}`)), '.']);
	const isKnown = (position: number, known: number) => position >= labels.length - known;
</script>

<Diagram {caption} {cites}>
	<StepControls steps={steps.map(({ asked, answer, note }) => `${t('Ask {asked}', { asked })}. ${answer} ${note}`)} bind:current />
	<ol>
		{#each steps as { asked, known, answer, note }, i (i)}
			<li data-step={stepState(current, i)} aria-current={current === i ? 'step' : undefined}>
				<p class="asked">{t('Ask {asked}', { asked })}</p>
				<p class="name">
					<span class="visually-hidden">
						{known === 1 ? t('It answers for the root, the last dot:') : t('It answers for the end of the name:')}
					</span>
					{#each labels as label, position (position)}
						<span class={{ known: isKnown(position, known) }} aria-hidden={!isKnown(position, known)}>{label}</span>
					{/each}
				</p>
				<div class="answer">
					<strong><LinkedText text={answer} /></strong>
					<p><LinkedText text={note} /></p>
				</div>
			</li>
		{/each}
	</ol>
</Diagram>

<style>
	ol {
		display: grid;
		gap: 1.6rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
		gap: 0.5rem 2rem;
		align-items: start;
	}

	p {
		margin: 0;
		line-height: 1.45;
	}

	.asked {
		grid-column: 1 / -1;
		padding-bottom: 0.35rem;
		border-bottom: 2px solid var(--ink);
		font-weight: 700;
	}

	.name {
		display: flex;
		gap: 2px;
		font-family: var(--mono);
	}

	.name span:not(:global(.visually-hidden)) {
		padding: 0.45rem 0.5rem;
		background: var(--wire-tint);
		line-height: 1.3;
	}

	.name .known:not(:global(.visually-hidden)) {
		background: var(--wire);
		color: var(--sheet);
		font-weight: 600;
	}

	.answer p {
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	/* The question first, then the part of the name that the server knows, then its answer. */
	@media (prefers-reduced-motion: no-preference) {
		[data-step='now'] .known:not(:global(.visually-hidden)) {
			animation: light-up 0.5s 0.6s backwards;
		}

		[data-step='now'] .answer {
			animation: arrive 0.5s 1.3s backwards;
		}
	}

	@keyframes light-up {
		from {
			background: var(--wire-tint);
			color: var(--ink);
		}
	}

	@keyframes arrive {
		from {
			opacity: 0;
			translate: -1rem 0;
		}
	}
</style>
