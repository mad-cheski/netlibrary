<script lang="ts">
	import EntryList from '#lib/components/EntryList.svelte';
	import { LAYERS } from '#lib/content/layers.ts';
	import { protocolPath } from '#lib/content/links.ts';
	import { PROGRAMS } from '#lib/content/programs.ts';
	import { PROTOCOLS, protocolsInLayer } from '#lib/content/protocols.ts';
	import { buildSearchIndex, search } from '#lib/content/search.ts';

	const index = buildSearchIndex(PROTOCOLS, PROGRAMS);

	let query = $state('');
	const searching = $derived(query.trim() !== '');
	const results = $derived(search(index, query));
	const status = $derived(
		searching ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : ''
	);
</script>

<svelte:head>
	<title>All protocols | Netlibrary</title>
	<meta name="description" content="Every protocol documented on Netlibrary, grouped by layer." />
</svelte:head>

<h1>Protocols</h1>

<form role="search" onsubmit={(event) => event.preventDefault()}>
	<label for="query">Search protocols, header fields, flags, codes and programs</label>
	<input id="query" type="search" bind:value={query} placeholder="TTL, 0x0806, echo reply" autocomplete="off" />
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
		<p>Nothing matches “{query.trim()}”. Try a shorter word, or a field abbreviation such as DF.</p>
	{/if}
{:else}
	{#each [...LAYERS].reverse() as layer (layer.id)}
		<section data-layer={layer.id}>
			<h2>{layer.position}: {layer.name}</h2>
			<p class="description">{layer.description}</p>
			<EntryList
				entries={protocolsInLayer(layer.id).map(({ slug, name, fullName, summary, companion }) => ({
					title: name,
					href: protocolPath(slug),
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
