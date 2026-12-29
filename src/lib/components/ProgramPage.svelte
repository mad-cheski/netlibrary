<script lang="ts">
	import { protocolPath } from '#lib/content/links.ts';
	import { SOCKETS } from '#lib/content/programs.ts';
	import { getProtocol } from '#lib/content/protocols.ts';
	import { programSectionsOf } from '#lib/content/sections.ts';
	import type { Program } from '#lib/content/types.ts';
	import BeejLinks from './BeejLinks.svelte';
	import { addCopyButtons } from './copy-buttons.ts';
	import EntryList from './EntryList.svelte';
	import LinkList from './LinkList.svelte';
	import PageHeader from './PageHeader.svelte';
	import ProseBlock from './ProseBlock.svelte';

	let { program }: { program: Program } = $props();

	const sections = $derived(
		programSectionsOf(program).map((section) => ({ ...section, Prose: program.prose[section.id] }))
	);
	const socket = $derived(SOCKETS.find(({ id }) => id === program.socket));
	const protocols = $derived(
		program.protocols.map(getProtocol).map(({ slug, name, fullName, summary, layer, companion }) => ({
			title: name,
			href: protocolPath(slug),
			context: fullName,
			summary,
			layer,
			striped: companion
		}))
	);
</script>

<div data-layer={program.layer}>
	<PageHeader title={program.name} summary={program.summary}>
		<div><dt>Language</dt><dd>{program.language}</dd></div>
		<div><dt>Socket</dt><dd><code>{socket?.constant}</code></dd></div>
		<div><dt>Protocols</dt><dd><LinkList links={protocols} /></dd></div>
	</PageHeader>

	<article {@attach addCopyButtons}>
		{#each sections as { id, title, Prose } (id)}
			<section {id}>
				<h2>{title}</h2>
				{#if Prose}
					<ProseBlock><Prose /></ProseBlock>
				{:else}
					<p>The protocols behind this program, field by field:</p>
					<EntryList entries={protocols} />
					{#if program.beej.length > 0}
						<div class="guide">
							<p>The same calls in Beej’s Guide to Network Programming:</p>
							<BeejLinks sections={program.beej} />
						</div>
					{/if}
				{/if}
			</section>
		{/each}
	</article>
</div>

<style>
	section {
		padding-bottom: 3.75rem;
	}

	h2 {
		margin-bottom: 1rem;
	}

	.guide {
		margin-top: 2rem;
	}
</style>
