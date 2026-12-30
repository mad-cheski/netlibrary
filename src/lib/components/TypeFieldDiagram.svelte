<script lang="ts">
	import type { Citation, LayerId } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import Diagram from './Diagram.svelte';
	import LinkedText from './LinkedText.svelte';

	interface Example {
		/** What the receiver finds in the two bytes after the addresses. */
		value: number;
		/** What it does next. */
		then: string;
		/** What the receiver finds after those two bytes. */
		next: { label: string; layer?: LayerId }[];
	}

	interface Props {
		examples: Example[];
		caption: string;
		cites: Citation[];
	}

	let { examples, caption, cites }: Props = $props();
	const t = useText();

	/** Smallest EtherType. Anything below it is a length. */
	const ETHERTYPE_MIN = 0x0600;

	const branches = $derived([
		{
			answer: t('Yes: it is an EtherType'),
			meaning: t('The number says which protocol comes next.'),
			examples: examples.filter(({ value }) => value >= ETHERTYPE_MIN)
		},
		{
			answer: t('No: it is a length'),
			meaning: t('The number says how many bytes of data come next.'),
			examples: examples.filter(({ value }) => value < ETHERTYPE_MIN)
		}
	]);

	const hex = (value: number) => `0x${value.toString(16).toUpperCase().padStart(4, '0')}`;
</script>

<Diagram {caption} {cites}>
	<ol class="frame" data-layer="link">
		<li class="skipped"><strong>{t('MAC addresses')}</strong><span>{t('12 bytes, skipped')}</span></li>
		<li class="read"><strong>{t('Type or length')}</strong><span>{t('2 bytes, read now')}</span></li>
		<li class="rest"><strong>{t('Rest of the frame')}</strong><span>{t('not read yet')}</span></li>
	</ol>
	<div class="arrow" aria-hidden="true"></div>
	<p class="question">
		{t('Is this number {hex} ({decimal}) or more?', { hex: hex(ETHERTYPE_MIN), decimal: ETHERTYPE_MIN })}
	</p>

	<div class="branches">
		{#each branches as branch (branch.answer)}
			<section>
				<p class="answer">{branch.answer}</p>
				<p>{branch.meaning}</p>
				<ul>
					{#each branch.examples as example (example.value)}
						<li>
							<p class="if">{t('If it reads')} <b>{hex(example.value)}</b> ({example.value})</p>
							<div class="strip">
								<span class="value" data-layer="link">{hex(example.value)}</span>
								{#each example.next as part (part.label)}
									<span data-layer={part.layer}>{part.label}</span>
								{/each}
							</div>
							<p><LinkedText text={example.then} /></p>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</Diagram>

<style>
	ol,
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	p {
		margin: 0;
		line-height: 1.45;
	}

	.frame,
	.arrow {
		display: grid;
		grid-template-columns: 1.3fr 1fr 1.7fr;
		gap: 3px;
	}

	.frame li {
		display: grid;
		align-content: center;
		padding: 0.7rem 0.8rem;
		line-height: 1.3;
	}

	.frame span {
		font-size: var(--text-small);
	}

	.skipped {
		background: var(--wire-tint);
	}

	.read {
		background: var(--wire);
		color: var(--sheet);
	}

	.rest {
		background: var(--sheet);
	}

	.arrow {
		height: 2rem;
	}

	/* Hangs from the two bytes being read, in the middle column. */
	.arrow::before {
		content: '';
		grid-column: 2;
		justify-self: center;
		width: 16px;
		background: var(--ink);
		clip-path: polygon(37% 0, 63% 0, 63% 55%, 100% 55%, 50% 100%, 0 55%, 37% 55%);
	}

	.question,
	.answer {
		font-weight: 700;
	}

	.question {
		padding: 0.7rem 0.9rem;
		background: var(--ink);
		color: var(--sheet);
		text-align: center;
	}

	.branches {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(19rem, 100%), 1fr));
		gap: 1.75rem 2rem;
		margin-top: 1.4rem;
	}

	.answer {
		font-size: 1.15rem;
	}

	ul {
		display: grid;
		gap: 1.4rem;
		margin-top: 1.1rem;
	}

	.if b {
		font-family: var(--mono);
	}

	.strip {
		display: flex;
		gap: 3px;
		margin-block: 0.4rem 0.5rem;
	}

	.strip span {
		flex: 1;
		padding: 0.5rem 0.7rem;
		background: var(--ink-soft);
		color: var(--sheet);
		font-weight: 600;
		line-height: 1.3;
	}

	.strip span[data-layer] {
		background: var(--wire);
	}

	.strip .value {
		flex: none;
		font-family: var(--mono);
	}
</style>
