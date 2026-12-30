<script lang="ts">
	import type { HeaderField } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import { layoutFields, ROW_BITS } from '#lib/packet/layout.ts';

	interface Props {
		fields: readonly HeaderField[];
		/** Accessible name for the group of fields. */
		label: string;
		/** Radio group name. Grids that share it also share one selection. */
		group: string;
		selected: string;
		/** Prefix that keeps field ids unique when several headers share a selection. */
		scope: string;
		values?: Readonly<Record<string, string>>;
		ruler?: boolean;
	}

	let { fields, label, group, selected = $bindable(), scope, values, ruler = true }: Props = $props();
	const t = useText();

	const NARROW_BITS = 2;
	const COMPACT_BITS = 10;
	const RULER_TICKS = [0, 8, 16, 24, 31];

	const segments = $derived(layoutFields(fields));
	const keyOf = (field: HeaderField) => `${scope}.${field.id}`;
</script>

<fieldset>
	<legend class="visually-hidden">{label}</legend>

	{#if ruler}
		<div class="ruler" aria-hidden="true">
			{#each RULER_TICKS as tick (tick)}
				<span style:grid-column={tick + 1}>{tick}</span>
			{/each}
		</div>
	{/if}

	<div class="grid" style:--columns={ROW_BITS}>
		{#each segments as { field, row, start, bits, isFirst, stands } (`${field.id}-${row}`)}
			<label
				class={[
					'cell',
					bits <= NARROW_BITS && 'narrow',
					field.bits === null && 'variable',
					selected === keyOf(field) && 'is-selected',
					!isFirst && 'continued'
				]}
				style:grid-column="{start + 1} / span {bits}"
				style:grid-row={row + 1}
				title={field.name}
				for="{group}-{keyOf(field)}"
			>
				{#if isFirst}
					<input
						class="visually-hidden"
						type="radio"
						id="{group}-{keyOf(field)}"
						name={group}
						value={keyOf(field)}
						bind:group={selected}
					/>
					{#if bits <= COMPACT_BITS && field.short}
						<span class="name">{field.short}</span>
						<span class="visually-hidden">({field.name})</span>
					{:else}
						<span class="name">{field.name}</span>
					{/if}
					{#if values?.[field.id] !== undefined}
						<span class="value">{values[field.id]}</span>
					{/if}
				{:else}
					<!-- Hidden from the field's accessible name, which would otherwise repeat it. -->
					<span class="name" aria-hidden="true">
						{stands
							? t('{count} more rows like this one', { count: stands })
							: t('{name}, continued', { name: field.short ?? field.name })}
					</span>
				{/if}
			</label>
		{/each}
	</div>
</fieldset>

<style>
	fieldset {
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}

	.ruler,
	.grid {
		display: grid;
		grid-template-columns: repeat(32, minmax(0, 1fr));
	}

	.ruler {
		padding-bottom: 0.2rem;
		color: var(--ink-soft);
		font-family: var(--mono);
		font-size: 0.75rem;
		line-height: 1;
	}

	.ruler span {
		text-align: center;
	}

	.grid {
		gap: 2px;
		grid-auto-rows: minmax(var(--cell-height, 3.5rem), auto);
	}

	.cell {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-width: 0;
		padding: 0.2rem 0.55rem;
		background: var(--wire-tint);
		font-size: 0.92rem;
		line-height: 1.2;
		cursor: pointer;
	}

	.cell:hover {
		box-shadow: inset 0 0 0 2px var(--wire);
	}

	.cell.variable {
		background: repeating-linear-gradient(
			-45deg,
			var(--wire-tint) 0 10px,
			var(--sheet) 10px 16px
		);
	}

	.cell.is-selected {
		background: var(--wire);
		color: var(--sheet);
	}

	.cell:has(:focus-visible) {
		z-index: 1;
		outline: 3px solid var(--ink);
		outline-offset: 2px;
	}

	.name {
		overflow: hidden;
		font-weight: 600;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.continued .name {
		font-weight: 400;
	}

	.value {
		overflow: hidden;
		font-family: var(--mono);
		font-size: 0.88em;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.narrow {
		align-items: center;
		gap: 0.15rem;
		padding-inline: 0;
	}

	.narrow .name {
		font-size: 0.78rem;
		writing-mode: vertical-rl;
	}
</style>
