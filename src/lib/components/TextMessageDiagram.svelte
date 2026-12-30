<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import Diagram from './Diagram.svelte';
	import LinkedText from './LinkedText.svelte';

	interface Line {
		/** Exactly what is sent. Leave out for the empty line. */
		text?: string;
		/** What this line is for. */
		note: string;
	}

	interface Props {
		/** The message, line by line. */
		lines: Line[];
		caption: string;
		cites: Citation[];
	}

	let { lines, caption, cites }: Props = $props();
	const t = useText();
</script>

<Diagram {caption} {cites}>
	<ol>
		{#each lines as { text, note }, i (i)}
			<li>
				{#if text === undefined}<span class="line empty">{t('empty line')}</span>{:else}<code class="line">{text}</code>{/if}
				<span class="note"><LinkedText text={note} /></span>
			</li>
		{/each}
	</ol>
</Diagram>

<style>
	ol {
		display: grid;
		gap: 3px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
		gap: 0.25rem 1.25rem;
		align-items: center;
	}

	.line {
		align-self: stretch;
		padding: 0.55rem 0.8rem;
		background: var(--wire-tint);
		color: var(--ink);
		font-family: var(--mono);
		font-size: 0.95rem;
		line-height: 1.4;
		overflow-wrap: anywhere;
	}

	.empty {
		background: none;
		outline: 2px dashed var(--wire);
		outline-offset: -2px;
		color: var(--ink-soft);
	}

	.note {
		padding-block: 0.35rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
		line-height: 1.45;
	}
</style>
