<script lang="ts">
	import type { Code, CodeTable } from '#lib/content/types.ts';
	import { codeAnchor, tableAnchor } from '#lib/content/links.ts';
	import { useText } from '#lib/i18n/context.ts';
	import CiteList from './CiteList.svelte';

	interface Props {
		table: CodeTable;
		/** Id of the row to highlight. */
		target: string;
	}

	let { table, target }: Props = $props();
	const t = useText();

	const anchorOf = (code: Code) => code.anchor ?? codeAnchor(code.name);
</script>

<h3 id={table.anchor ?? tableAnchor(table.title)}>{table.title}</h3>
<p class="intro">{table.intro}</p>
<div class="scroll">
	<table>
		<thead>
			<tr>
				<th scope="col">{table.valueLabel}</th>
				<th scope="col">{t('Name')}</th>
				<th scope="col">{t('Meaning')}</th>
				<th scope="col">{t('Source')}</th>
			</tr>
		</thead>
		<tbody>
			{#each table.codes as code (code.name)}
				<tr id={anchorOf(code)} class={{ deprecated: code.deprecated, 'is-target': target === anchorOf(code) }}>
					<td class="value">{code.value}</td>
					<th scope="row">{code.name}</th>
					<td>{code.meaning}</td>
					<td><CiteList cites={code.cites} /></td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	h3 {
		margin-top: 2.25rem;
	}

	.intro {
		max-width: var(--measure);
		margin-block: 0.5rem 1rem;
	}

	.scroll {
		overflow-x: auto;
	}

	table {
		min-width: 38rem;
	}

	.value {
		min-width: 5.5rem;
		font-family: var(--mono);
		font-weight: 600;
	}

	th[scope='row'] {
		min-width: 9rem;
	}

	.deprecated .value,
	.deprecated th {
		color: var(--ink-soft);
		text-decoration: line-through;
	}
</style>
