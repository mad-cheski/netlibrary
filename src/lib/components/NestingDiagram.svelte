<script lang="ts">
	import type { Citation, LayerId } from '#lib/content/types.ts';
	import { useLocale, useText } from '#lib/i18n/context.ts';
	import { languageTag } from '#lib/i18n/locales.ts';
	import { payloadSizes, type Envelope } from '#lib/packet/nesting.ts';
	import Diagram from './Diagram.svelte';
	import LinkedText from './LinkedText.svelte';

	interface Row extends Envelope {
		/** What the header is called, such as "IPv4 header". */
		name: string;
		layer: LayerId;
		/** What the bytes after the payload are called. */
		trailerName?: string;
		/** How the receiver knows what the payload is. */
		next?: string;
	}

	interface Props {
		/** From the outside in. */
		rows: Row[];
		/** What is inside the last row. */
		data: { label: string; size: number };
		caption: string;
		cites: Citation[];
	}

	let { rows, data, caption, cites }: Props = $props();
	const locale = useLocale();
	const t = useText();

	const payloads = $derived(payloadSizes(rows, data.size));
	const trailers = $derived(rows.filter(({ trailer }) => trailer).length);
	/** Trailers of the rows inside this one. They are part of its payload. */
	const trailersInside = (i: number) => rows.slice(i + 1).filter(({ trailer }) => trailer).length;
	const bytes = (size: number) =>
		size === 1 ? t('1 byte') : t('{count} bytes', { count: size.toLocaleString(languageTag(locale())) });
</script>

<Diagram {caption} {cites}>
	<ol style:--headers={rows.length} style:--trailer-columns={trailers > 0 ? `repeat(${trailers}, 4.75rem)` : ' '}>
		{#each rows as { name, layer, header, trailer, trailerName, next }, i (i)}
			<li data-layer={layer} style:--depth={i} style:--inside={trailersInside(i)}>
				<div class="header"><strong>{name}</strong><span>{bytes(header)}</span></div>
				<div class={['payload', i === rows.length - 1 && 'innermost']}>
					<strong>{i === rows.length - 1 ? data.label : t('Payload')}</strong><span>{bytes(payloads[i])}</span>
				</div>
				{#if trailer}
					<div class="header trailer"><strong>{trailerName ?? 'FCS'}</strong><span>{bytes(trailer)}</span></div>
				{/if}
				{#if next}<p><LinkedText text={next} /></p>{/if}
			</li>
		{/each}
	</ol>
</Diagram>

<style>
	ol {
		container-type: inline-size;
		display: grid;
		gap: 0.9rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Every row uses the same columns, so a payload sits right above the row that opens it. */
	li {
		display: grid;
		grid-template-columns: repeat(var(--headers), minmax(0, 1fr)) minmax(0, 1.5fr) var(--trailer-columns);
		gap: 0.45rem 3px;
	}

	.header:not(.trailer) {
		grid-column: calc(var(--depth) + 1);
	}

	.payload {
		grid-column: calc(var(--depth) + 2) / calc(var(--headers) + var(--inside) + 2);
	}

	p {
		grid-column: calc(var(--depth) + 1) / -1;
	}

	.header,
	.payload {
		display: grid;
		grid-row: 1;
		align-content: center;
		padding: 0.6rem 0.7rem;
		line-height: 1.3;
	}

	.header {
		background: var(--wire);
		color: var(--sheet);
	}

	.trailer {
		grid-column: calc(var(--headers) + var(--inside) + 2);
	}

	.payload {
		background: var(--wire-tint);
	}

	.innermost {
		background: var(--ink-soft);
		color: var(--sheet);
	}

	span,
	p {
		font-size: var(--text-small);
	}

	p {
		margin: 0;
		color: var(--ink-soft);
		line-height: 1.45;
	}

	/* Without room for a column per header, each row is indented a little more than the last. */
	@container (max-width: 34rem) {
		li {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) 4.75rem;
			margin-left: calc(var(--depth) * 0.9rem);
		}

		.header:not(.trailer) {
			grid-column: 1;
		}

		.payload {
			grid-column: 2;
		}

		.trailer {
			grid-column: 3;
		}

		.header,
		.payload {
			padding-inline: 0.5rem;
			overflow-wrap: anywhere;
		}

		strong {
			font-size: var(--text-small);
			hyphens: auto;
		}

		p {
			grid-column: 1 / -1;
		}
	}
</style>
