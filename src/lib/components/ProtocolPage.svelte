<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { LAYERS } from '#lib/content/layers.ts';
	import { fieldAnchor } from '#lib/content/links.ts';
	import { getRfc } from '#lib/content/rfcs.ts';
	import { sectionsOf } from '#lib/content/sections.ts';
	import type { Protocol } from '#lib/content/types.ts';
	import { fieldOffsets, formatSize } from '#lib/packet/layout.ts';
	import BitGrid from './BitGrid.svelte';
	import CiteList from './CiteList.svelte';
	import CodeTable from './CodeTable.svelte';
	import { addCopyButtons } from './copy-buttons.ts';
	import FieldDetail from './FieldDetail.svelte';
	import { resetScroll } from './reset-scroll.ts';
	import Wire from './Wire.svelte';

	let { protocol }: { protocol: Protocol } = $props();

	/** Id of the table row the address points to. CSS :target misses navigation from another page. */
	let target = $state('');
	afterNavigate(({ to }) => (target = to?.url.hash.slice(1) ?? ''));

	const layer = $derived(LAYERS.find(({ id }) => id === protocol.layer));
	const sections = $derived(sectionsOf(protocol));
	const offsets = $derived(fieldOffsets(protocol.header));

	const references = $derived(
		protocol.references.map((reference) => ({ ...reference, ...getRfc(reference.rfc) }))
	);

	// svelte-ignore state_referenced_locally (the page remounts for each protocol)
	let selected = $state(`${protocol.slug}.${protocol.header[0].id}`);
	const field = $derived(
		protocol.header.find(({ id }) => `${protocol.slug}.${id}` === selected) ?? protocol.header[0]
	);

	const { origin: Origin, concept: Concept, technical: Technical, diagrams: Diagrams } = $derived(
		protocol.prose
	);
	const InC = $derived(protocol.c);
</script>

<!-- Links within the page change only the hash. -->
<svelte:window onhashchange={() => (target = location.hash.slice(1))} />

{#snippet heading(id: string)}
	<h2>{sections.find((section) => section.id === id)?.title}</h2>
{/snippet}

<div class="page" data-layer={protocol.layer}>
	<header>
		{#if protocol.draft}<p class="draft">Draft. This page is not part of the published site.</p>{/if}
		<Wire striped={protocol.companion} />
		<h1>{protocol.name}</h1>
		{#if protocol.fullName !== protocol.name}<p class="full-name">{protocol.fullName}</p>{/if}
		<p class="summary">{protocol.summary}</p>
		<dl>
			{#if layer}<div><dt>Layer</dt><dd>{layer.position}, {layer.name.toLowerCase()}</dd></div>{/if}
			{#each protocol.facts as fact (fact.label)}
				<div><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
			{/each}
		</dl>
	</header>

	<article {@attach addCopyButtons}>
		<section id="origin" class="prose">{@render heading('origin')}<Origin /></section>
		<section id="concept" class="prose">{@render heading('concept')}<Concept /></section>
		<section id="diagrams" class="prose">{@render heading('diagrams')}<Diagrams /></section>

		<section id="header">
			{@render heading('header')}
			<p class="intro">{protocol.headerIntro}</p>
			<div class="explorer">
				<div class="grid-scroll">
					<div class="grid-width">
						<BitGrid
							fields={protocol.header}
							label="{protocol.name} fields"
							group="header"
							scope={protocol.slug}
							bind:selected
						/>
					</div>
				</div>
				<div class="detail" {@attach resetScroll(selected)}><FieldDetail {field} /></div>
			</div>

			<h3>All fields</h3>
			<div class="table-scroll">
				<table>
					<thead>
						<tr>
							<th scope="col">Field</th>
							<th scope="col">Starts at bit</th>
							<th scope="col">Size</th>
							<th scope="col">Purpose</th>
							<th scope="col">Source</th>
						</tr>
					</thead>
					<tbody>
						{#each protocol.header as row, i (row.id)}
							<tr id={fieldAnchor(row.id)} class={{ 'is-target': target === fieldAnchor(row.id) }}>
								<th scope="row">{row.name}{row.short && row.short === row.short.toUpperCase() ? ` (${row.short})` : ''}</th>
								<td>{offsets[i] ?? 'Varies'}</td>
								<td>{formatSize(row)}</td>
								<td>{row.summary}</td>
								<td><CiteList cites={row.cites} /></td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<section id="codes">
			{@render heading('codes')}
			{#each protocol.codeSection.tables as table (table.title)}
				<CodeTable {table} {target} />
			{/each}
		</section>

		<section id="technical" class="prose">{@render heading('technical')}<Technical /></section>

		{#if InC}<section id="c" class="prose">{@render heading('c')}<InC /></section>{/if}

		<section id="references">
			{@render heading('references')}
			<p class="intro">This page is based on the documents below. Links in the text go to the exact section or page.</p>
			<ul class="references">
				{#each references as { rfc, role, title, published, replacedBy } (rfc)}
					<li>
						<a href="https://www.rfc-editor.org/rfc/rfc{rfc}.html">RFC {rfc}: {title}</a>
						<p>{published}. {role}{replacedBy ? ` Replaced by RFC ${replacedBy}.` : ''}</p>
					</li>
				{/each}
				{#each protocol.otherStandards ?? [] as { name, note } (name)}
					<li><strong>{name}</strong><p>{note}</p></li>
				{/each}
			</ul>
		</section>
	</article>
</div>

<style>
	.draft {
		padding: 0.6rem 1rem;
		background: var(--ink);
		color: var(--sheet);
		font-weight: 600;
	}

	header {
		display: grid;
		gap: 0.75rem;
		padding-block: 0.5rem 3rem;
	}

	h1 {
		margin-top: 1.25rem;
		font-size: clamp(3rem, 2rem + 5vw, 5.5rem);
		line-height: 0.95;
	}

	.full-name {
		color: var(--ink-soft);
		font-size: var(--text-lead);
	}

	.summary {
		max-width: 46ch;
		font-size: 1.45rem;
		line-height: 1.4;
	}

	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 2.75rem;
		margin: 0.75rem 0 0;
	}

	dt {
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	dd {
		margin: 0;
		font-weight: 650;
	}

	section {
		padding-bottom: 3.75rem;
	}

	section > :global(h2) {
		margin-bottom: 1rem;
	}

	h3 {
		margin: 2.5rem 0 0.75rem;
	}

	.intro {
		max-width: var(--measure);
		margin-bottom: 1.25rem;
	}

	.grid-scroll,
	.table-scroll {
		overflow-x: auto;
	}

	/* Room for focus outlines, which the scroll container would clip. */
	.grid-scroll {
		margin: -5px;
		padding: 5px;
	}

	/* Wide enough for one-bit flags to stay easy to tap. */
	.grid-width {
		min-width: 50rem;
	}

	/* Keeps the explanation on screen while the reader picks fields in a grid taller than the screen. */
	.detail {
		position: sticky;
		bottom: 0;
		z-index: 2;
		max-height: 45vh;
		margin-top: 1rem;
		overflow-y: auto;
		border-top: 2px solid var(--sheet);
		background: var(--panel);
		/* Hides the grid in the 5px that .grid-scroll adds on each side. */
		box-shadow:
			-5px 0 0 var(--sheet),
			5px 0 0 var(--sheet);
	}

	/* On paper there is no screen to stick to, and the panel would cover the grid. */
	@media print {
		.detail {
			position: static;
			max-height: none;
			overflow: visible;
		}
	}

	/* Scroll a field picked by keyboard clear of the explanation. A clicked one is already in view. */
	.explorer :global(input:focus-visible) {
		scroll-margin-bottom: 52vh;
	}

	.table-scroll table {
		min-width: 46rem;
	}

	.references {
		display: grid;
		gap: 1.1rem;
		max-width: var(--measure);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.references a {
		font-weight: 600;
	}

	.references p {
		color: var(--ink-soft);
	}

	.prose > :global(:is(p, ul, ol)) {
		max-width: var(--measure);
		margin-block: 0 1.1rem;
	}

	.prose > :global(:is(ul, ol)) {
		padding-left: 1.4rem;
	}

	.prose > :global(ul > li),
	.prose > :global(ol > li) {
		margin-bottom: 0.35rem;
	}

	.prose > :global(h3) {
		margin: 2.25rem 0 0.6rem;
	}
</style>
