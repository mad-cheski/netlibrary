<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { BEEJ_URL } from '#lib/content/beej.ts';
	import { programsUsing, type Library } from '#lib/content/library.ts';
	import { fieldAnchor, programPath } from '#lib/content/links.ts';
	import type { Prose } from '#lib/content/prose.ts';
	import { getRfc, publicationDate } from '#lib/content/rfcs.ts';
	import { sectionsOf } from '#lib/content/sections.ts';
	import type { Protocol } from '#lib/content/types.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import { fieldOffsets, formatSize } from '#lib/packet/layout.ts';
	import BeejLinks from './BeejLinks.svelte';
	import BitGrid from './BitGrid.svelte';
	import CiteList from './CiteList.svelte';
	import CodeTable from './CodeTable.svelte';
	import { copyButtons } from './copy-buttons.ts';
	import FieldDetail from './FieldDetail.svelte';
	import LinkList from './LinkList.svelte';
	import PageHeader from './PageHeader.svelte';
	import ProseBlock from './ProseBlock.svelte';
	import { resetScroll } from './reset-scroll.ts';

	let { library, protocol, prose }: { library: Library; protocol: Protocol; prose: Prose } = $props();

	const t = useText();
	const link = useLink();

	/** Id of the table row the address points to. CSS :target misses navigation from another page. */
	let target = $state('');
	afterNavigate(({ to }) => (target = to?.url.hash.slice(1) ?? ''));

	const layer = $derived(library.layers.find(({ id }) => id === protocol.layer));
	const sections = $derived(
		sectionsOf(protocol, library.locale).map((section) => ({ ...section, Prose: prose[section.id] }))
	);
	const programs = $derived(
		programsUsing(library, protocol.slug).map(({ name, slug }) => ({ title: name, href: link(programPath(slug)) }))
	);
	const offsets = $derived(fieldOffsets(protocol.header));

	const references = $derived(
		protocol.references.map((reference) => ({ ...reference, ...getRfc(reference.rfc) }))
	);

	// svelte-ignore state_referenced_locally (the page remounts for each protocol)
	let selected = $state(`${protocol.slug}.${protocol.header[0].id}`);
	const field = $derived(
		protocol.header.find(({ id }) => `${protocol.slug}.${id}` === selected) ?? protocol.header[0]
	);
</script>

<!-- Links within the page change only the hash. -->
<svelte:window onhashchange={() => (target = location.hash.slice(1))} />

{#snippet headerBlock()}
	<p class="intro">{protocol.headerIntro}</p>
	<div class="explorer">
		<div class="grid-scroll">
			<div class="grid-width">
				<BitGrid
					fields={protocol.header}
					label={t('{name} fields', { name: protocol.name })}
					group="header"
					scope={protocol.slug}
					bind:selected
				/>
			</div>
		</div>
		<div class="detail" {@attach resetScroll(selected)}><FieldDetail {field} /></div>
	</div>

	<h3>{t('All fields')}</h3>
	<div class="table-scroll">
		<table>
			<thead>
				<tr>
					<th scope="col">{t('Field')}</th>
					<th scope="col">{t('Starts at bit')}</th>
					<th scope="col">{t('Size')}</th>
					<th scope="col">{t('Purpose')}</th>
					<th scope="col">{t('Source')}</th>
				</tr>
			</thead>
			<tbody>
				{#each protocol.header as row, i (row.id)}
					<tr id={fieldAnchor(row.id)} class={{ 'is-target': target === fieldAnchor(row.id) }}>
						<th scope="row">{row.name}{row.short && row.short === row.short.toUpperCase() ? ` (${row.short})` : ''}</th>
						<td>{offsets[i] ?? t('Varies')}</td>
						<td>{formatSize(row, library.locale)}</td>
						<td>{row.summary}</td>
						<td><CiteList cites={row.cites} /></td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/snippet}

{#snippet codesBlock()}
	{#each protocol.codeSection.tables as table (table.title)}
		<CodeTable {table} {target} />
	{/each}
{/snippet}

{#snippet referencesBlock()}
	<p class="intro">
		{t('This page is based on the documents below. Links in the text go to the exact section or page.')}
	</p>
	<ul class="references">
		{#each references as { rfc, role, title, published, replacedBy } (rfc)}
			<li>
				<a href="https://www.rfc-editor.org/rfc/rfc{rfc}.html">RFC {rfc}: {title}</a>
				<p>
					{publicationDate({ published }, library.locale)}. {role}
					{replacedBy ? t('Replaced by RFC {rfc}.', { rfc: replacedBy }) : ''}
				</p>
			</li>
		{/each}
		{#each protocol.otherStandards ?? [] as { name, note } (name)}
			<li><strong>{name}</strong><p>{note}</p></li>
		{/each}
	</ul>
	{#if protocol.beej}
		<h3>{t('Further reading')}</h3>
		<p class="intro">
			<a href={BEEJ_URL}>Beej’s Guide to Network Programming</a>{t(
				', by Brian “Beej Jorgensen” Hall, teaches sockets in C from the beginning. These sections go well with this page:'
			)}
		</p>
		<BeejLinks sections={protocol.beej} />
	{/if}
{/snippet}

<div class="page" data-layer={protocol.layer}>
	{#if protocol.draft}<p class="draft">{t('Draft. This page is not part of the published site.')}</p>{/if}
	<PageHeader title={protocol.name} subtitle={protocol.fullName} summary={protocol.summary} striped={protocol.companion}>
		{#if layer}<div><dt>{t('Layer')}</dt><dd>{layer.position}, {layer.name.toLowerCase()}</dd></div>{/if}
		{#each protocol.facts as fact (fact.label)}
			<div><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
		{/each}
		{#if programs.length > 0}
			<div><dt>{t('Programs that use it')}</dt><dd><LinkList links={programs} /></dd></div>
		{/if}
	</PageHeader>

	<article {@attach copyButtons(t)}>
		{#each sections as { id, title, Prose } (id)}
			<section {id}>
				<h2>{title}</h2>
				{#if id === 'header'}{@render headerBlock()}
				{:else if id === 'codes'}{@render codesBlock()}
				{:else if id === 'references'}{@render referencesBlock()}{/if}
				{#if Prose}<ProseBlock><Prose /></ProseBlock>{/if}
			</section>
		{/each}
	</article>
</div>

<style>
	.draft {
		padding: 0.6rem 1rem;
		background: var(--ink);
		color: var(--sheet);
		font-weight: 600;
	}

	section {
		padding-bottom: 3.75rem;
	}

	h2 {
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
</style>
