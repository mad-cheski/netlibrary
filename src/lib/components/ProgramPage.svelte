<script lang="ts">
	import { getProtocol, type Library } from '#lib/content/library.ts';
	import { protocolPath } from '#lib/content/links.ts';
	import type { Prose } from '#lib/content/prose.ts';
	import { programSectionsOf } from '#lib/content/sections.ts';
	import type { Program } from '#lib/content/types.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import BeejLinks from './BeejLinks.svelte';
	import { copyButtons } from './copy-buttons.ts';
	import EntryList from './EntryList.svelte';
	import LinkList from './LinkList.svelte';
	import PageHeader from './PageHeader.svelte';
	import ProseBlock from './ProseBlock.svelte';

	let { library, program, prose }: { library: Library; program: Program; prose: Prose } = $props();

	const t = useText();
	const link = useLink();

	const sections = $derived(
		programSectionsOf(program, library.locale).map((section) => ({ ...section, Prose: prose[section.id] }))
	);
	const socket = $derived(library.sockets.find(({ id }) => id === program.socket));
	const protocols = $derived(
		program.protocols.map((slug) => getProtocol(library, slug)).map(({ slug, name, fullName, summary, layer, companion }) => ({
			title: name,
			href: link(protocolPath(slug)),
			context: fullName,
			summary,
			layer,
			striped: companion
		}))
	);
</script>

<div data-layer={program.layer}>
	<PageHeader title={program.name} summary={program.summary}>
		<div><dt>{t('Language')}</dt><dd>{program.language}</dd></div>
		<div><dt>{t('Socket')}</dt><dd><code>{socket?.constant}</code></dd></div>
		<div><dt>{t('Protocols')}</dt><dd><LinkList links={protocols} /></dd></div>
	</PageHeader>

	<article {@attach copyButtons(t)}>
		{#each sections as { id, title, Prose } (id)}
			<section {id}>
				<h2>{title}</h2>
				{#if Prose}
					<ProseBlock><Prose /></ProseBlock>
				{:else}
					<p>{t('The protocols behind this program, field by field:')}</p>
					<EntryList entries={protocols} />
					{#if program.beej.length > 0}
						<div class="guide">
							<p>{t('The same calls in Beej’s Guide to Network Programming:')}</p>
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
