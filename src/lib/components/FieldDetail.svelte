<script lang="ts">
	import type { HeaderField } from '#lib/content/types.ts';
	import { useLocale, useText } from '#lib/i18n/context.ts';
	import { formatSize } from '#lib/packet/layout.ts';
	import CiteList from './CiteList.svelte';

	interface Props {
		field: HeaderField;
		protocolName?: string;
		value?: string;
	}

	let { field, protocolName, value }: Props = $props();
	const locale = useLocale();
	const t = useText();

	const facts = $derived(
		[protocolName, formatSize(field, locale()), value === undefined ? undefined : t('here: {value}', { value })]
			.filter((fact) => fact !== undefined)
			.join(', ')
	);
</script>

<div class="detail" aria-live="polite">
	<h3>{field.name}</h3>
	<p class="facts">{facts}</p>
	<p>{field.summary} {field.detail}</p>
	<CiteList cites={field.cites} />
</div>

<style>
	.detail {
		display: grid;
		align-content: start;
		gap: 0.5rem;
		max-width: var(--measure);
		padding: 1.1rem 1.3rem 1.2rem;
		border-left: 6px solid var(--wire);
		background: var(--panel);
	}

	.facts {
		color: var(--ink-soft);
		font-size: var(--text-small);
	}
</style>
