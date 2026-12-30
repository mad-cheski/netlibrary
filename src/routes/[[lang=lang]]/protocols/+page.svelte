<script lang="ts">
	import EntryList from '#lib/components/EntryList.svelte';
	import { protocolsInLayer } from '#lib/content/library.ts';
	import { protocolPath } from '#lib/content/links.ts';
	import { buildSearchIndex, search } from '#lib/content/search.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const library = $derived(data.library);
	const t = useText();
	const link = useLink();

	const index = $derived(buildSearchIndex(library.protocols, library.programs, library.locale));

	let query = $state('');
	const searching = $derived(query.trim() !== '');
	const results = $derived(search(index, query));
	const count = $derived(results.length === 1 ? t('1 result') : t('{count} results', { count: results.length }));
	const status = $derived(searching ? count : '');
</script>

<svelte:head>
	<title>{t('All protocols')} | Netlibrary</title>
	<meta name="description" content={t('Every protocol documented on Netlibrary, grouped by layer.')} />
</svelte:head>

<h1>{t('Protocols')}</h1>

<form role="search" onsubmit={(event) => event.preventDefault()}>
	<label for="query">{t('Search protocols, header fields, flags, codes and programs')}</label>
	<input id="query" type="search" bind:value={query} placeholder={t('TTL, 0x0806, echo reply')} autocomplete="off" />
	<p class="status" role="status">{status}</p>
</form>

{#if searching}
	{#if results.length > 0}
		<ul class="results">
			{#each results as result (result.href)}
				<li>
					<a href={result.href}>{result.title}</a>
					<span class="context">{result.context}</span>
					<p>{result.description}</p>
				</li>
			{/each}
		</ul>
	{:else}
		<p>
			{t('Nothing matches “{query}”. Try a shorter word, or a field abbreviation such as DF.', { query: query.trim() })}
		</p>
	{/if}
{:else}
	{#each [...library.layers].reverse() as layer (layer.id)}
		<section data-layer={layer.id}>
			<h2>{layer.position}: {layer.name}</h2>
			<p class="description">{layer.description}</p>
			<EntryList
				entries={protocolsInLayer(library, layer.id).map(({ slug, name, fullName, summary, companion }) => ({
					title: name,
					href: link(protocolPath(slug)),
					context: fullName,
					summary,
					layer: layer.id,
					striped: companion
				}))}
			/>
		</section>
	{/each}
{/if}

<style>
	h1 {
		margin-bottom: 1.5rem;
	}

	form {
		max-width: 38rem;
		margin-bottom: 2rem;
	}

	label {
		display: block;
		margin-bottom: 0.4rem;
		font-weight: 600;
	}

	input {
		width: 100%;
		padding: 0.75rem 1rem;
		border: 2px solid var(--ink);
		border-radius: 0;
		background: var(--sheet);
		color: var(--ink);
		font: inherit;
		font-size: 1.15rem;
	}

	input::placeholder {
		color: var(--ink-soft);
		opacity: 1;
	}

	.status {
		min-height: 1.6em;
		margin-top: 0.4rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	section {
		padding-bottom: 3rem;
	}

	.description,
	.context {
		color: var(--ink-soft);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.results li {
		max-width: var(--measure);
		padding-block: 0.8rem;
		border-top: 1px solid var(--rule);
	}

	.results a {
		margin-right: 0.75rem;
		font-weight: 650;
	}
</style>
