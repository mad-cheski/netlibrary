<script lang="ts">
	import BitGrid from '#lib/components/BitGrid.svelte';
	import EntryList from '#lib/components/EntryList.svelte';
	import FieldDetail from '#lib/components/FieldDetail.svelte';
	import { resetScroll } from '#lib/components/reset-scroll.ts';
	import Wire from '#lib/components/Wire.svelte';
	import { getProtocol, protocolsInLayer } from '#lib/content/library.ts';
	import { programPath, PROGRAMS_PATH, protocolPath, PROTOCOLS_PATH } from '#lib/content/links.ts';
	import { sectionsOf } from '#lib/content/sections.ts';
	import type { HeaderField, Protocol } from '#lib/content/types.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import { pingValues } from '#lib/packet/ping.ts';
	import type { PageProps } from './$types';

	interface Block {
		id: string;
		protocol: Protocol;
		fields: HeaderField[];
		values: Record<string, string>;
	}

	let { data }: PageProps = $props();
	const library = $derived(data.library);

	const t = useText();
	const link = useLink();

	const ethernet = $derived(getProtocol(library, 'ethernet'));
	const ipv4 = $derived(getProtocol(library, 'ipv4'));
	const icmp = $derived(getProtocol(library, 'icmp'));

	const pick = (protocol: Protocol, keep: (id: string) => boolean) =>
		protocol.header.filter((field) => keep(field.id));

	/** The frame in transmission order: the Ethernet check comes after everything it protects. */
	const blocks: Block[] = $derived([
		{
			id: 'ethernet',
			protocol: ethernet,
			fields: pick(ethernet, (id) => id !== 'payload' && id !== 'fcs'),
			values: pingValues.ethernet
		},
		{
			id: 'ipv4',
			protocol: ipv4,
			fields: pick(ipv4, (id) => id !== 'options'),
			values: pingValues.ipv4
		},
		{ id: 'icmp', protocol: icmp, fields: icmp.header, values: pingValues.icmp },
		{
			id: 'trailer',
			protocol: ethernet,
			fields: pick(ethernet, (id) => id === 'fcs'),
			values: pingValues.ethernet
		}
	]);

	let selected = $state('ipv4.ttl');

	const current = $derived.by(() => {
		for (const block of blocks) {
			const field = block.fields.find(({ id }) => `${block.id}.${id}` === selected);
			if (field) return { block, field };
		}
		throw new Error(`No field on the home page matches "${selected}"`);
	});
</script>

<svelte:head>
	<title>{t('Netlibrary: internet protocols, explained down to the bit')}</title>
	<meta
		name="description"
		content={t(
			'Origins, concepts, diagrams and flag tables for internet protocols, with links to the RFC section behind every explanation.'
		)}
	/>
</svelte:head>

<section class="hero">
	<div class="intro">
		<h1>{t('Internet protocols, explained down to the bit')}</h1>
		<p class="lead">
			{t('Where each protocol came from, how it works and what every field means, with links to the RFCs behind it.')}
		</p>
		<div class="detail" data-layer={current.block.protocol.layer} {@attach resetScroll(selected)}>
			<FieldDetail
				field={current.field}
				protocolName={current.block.protocol.name}
				value={current.block.values[current.field.id]}
			/>
		</div>
	</div>

	<div class="packet">
		<p class="caption">{t('This is one ping, field by field. Pick a field to read what it does.')}</p>
		{#each blocks as block, i (block.id)}
			<div class={['block', block.protocol.companion && 'companion']} data-layer={block.protocol.layer}>
				<a href={link(protocolPath(block.protocol.slug))} class="tag" tabindex={block.id === 'trailer' ? -1 : undefined}>
					{block.protocol.name}
				</a>
				<BitGrid
					fields={block.fields}
					label={t('{name} fields', { name: block.protocol.name })}
					group="ping"
					scope={block.id}
					values={block.values}
					ruler={i === 0}
					bind:selected
				/>
			</div>
		{/each}
	</div>
</section>

<section class="library" aria-labelledby="library-title">
	<div class="library-head">
		<h2 id="library-title">{t('Protocols by layer')}</h2>
		<a href={link(PROTOCOLS_PATH)}>{t('Search all protocols and fields')}</a>
	</div>
	{#each [...library.layers].reverse() as layer (layer.id)}
		<div class="layer" data-layer={layer.id}>
			<div class="layer-head">
				<h3>{layer.position}: {layer.name}</h3>
				<p>{layer.description}</p>
			</div>
			<ul>
				{#each protocolsInLayer(library, layer.id) as protocol (protocol.slug)}
					<li>
						<Wire striped={protocol.companion} />
						<h4><a href={link(protocolPath(protocol.slug))}>{protocol.name}</a></h4>
						<p>{protocol.summary}</p>
						<p class="sections">
							{#each sectionsOf(protocol, library.locale) as section (section.id)}
								<a href="{link(protocolPath(protocol.slug))}#{section.id}">{section.title}</a>
							{/each}
						</p>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</section>

<section class="programs" aria-labelledby="programs-title">
	<div class="library-head">
		<h2 id="programs-title">{t('Programs, step by step')}</h2>
		<a href={link(PROGRAMS_PATH)}>{t('All programs')}</a>
	</div>
	<EntryList
		entries={library.programs.map(({ slug, name, language, summary, layer }) => ({
			title: name,
			href: link(programPath(slug)),
			context: language,
			summary,
			layer
		}))}
	/>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 1.5rem clamp(2rem, 4vw, 3.5rem);
		padding-block: clamp(1rem, 3vw, 2.5rem) 4rem;
	}

	.intro {
		display: grid;
		grid-template-rows: auto auto 1fr;
		gap: 1.25rem;
	}

	.lead {
		color: var(--ink-soft);
		font-size: var(--text-lead);
		line-height: 1.45;
	}

	/* Follows the reader down the packet, which can be taller than the screen. */
	.detail {
		position: sticky;
		top: 1rem;
		align-self: start;
		max-height: calc(100vh - 2rem);
		margin-top: 0.75rem;
		overflow-y: auto;
	}

	.packet {
		--cell-height: 3.1rem;
		min-width: 0;
	}

	.caption {
		margin-bottom: 0.9rem;
		color: var(--ink-soft);
	}

	.block {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr);
		align-items: end;
		margin-bottom: 0.5rem;
	}

	.tag {
		align-self: stretch;
		display: flex;
		align-items: center;
		margin-right: 0.6rem;
		border-right: 6px solid var(--wire);
		font-size: 0.95rem;
		font-weight: 700;
	}

	.companion .tag {
		border-right-style: dashed;
	}

	.library {
		display: grid;
		gap: 2.5rem;
	}

	.programs {
		padding-top: 4rem;
	}

	.library-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 2rem;
	}

	.layer {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
		gap: 1.25rem clamp(1.5rem, 4vw, 3rem);
	}

	.layer-head p {
		margin-top: 0.35rem;
		color: var(--ink-soft);
	}

	ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: 2rem clamp(1.5rem, 4vw, 3rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		align-content: start;
		gap: 0.6rem;
	}

	h4 {
		margin: 0.5rem 0 0;
		font-size: 2.2rem;
		font-weight: 750;
		letter-spacing: -0.02em;
		line-height: 1;
	}

	h4 a {
		text-decoration: none;
	}

	h4 a:hover {
		text-decoration: underline;
	}

	.sections {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15rem 1rem;
		font-size: var(--text-small);
	}

	/* On a wide but short screen, the title spans both columns so the explanation starts higher. */
	@media (width > 62rem) and (height <= 56rem) {
		.intro {
			display: contents;
		}

		h1,
		.lead {
			grid-column: 1 / -1;
		}

		.detail {
			margin-top: 0;
		}
	}

	@media (max-width: 62rem) {
		.hero,
		.layer {
			grid-template-columns: minmax(0, 1fr);
		}

		/* Keep the explanation on screen while the reader picks fields above it. */
		.intro {
			display: contents;
		}

		.detail {
			top: auto;
			bottom: 0;
			z-index: 1;
			align-self: auto;
			order: 1;
			margin-top: 0;
			max-height: 45vh;
			border-top: 2px solid var(--sheet);
		}

		/* Scroll a field picked by keyboard clear of the panel. A clicked one is already in view. */
		.packet :global(input:focus-visible) {
			scroll-margin-bottom: 52vh;
		}
	}

	@media (max-width: 40rem) {
		.block {
			grid-template-columns: minmax(0, 1fr);
			margin-bottom: 1.1rem;
		}

		.tag {
			margin: 0 0 0.35rem;
			padding-left: 0.6rem;
			border-right: 0;
			border-left: 6px solid var(--wire);
		}

		.packet {
			overflow-x: auto;
		}

		.block {
			min-width: 50rem;
		}
	}

	/* On paper there is no screen to stick to, and the panel would cover the packet. */
	@media print {
		.detail {
			position: static;
			max-height: none;
			overflow: visible;
		}
	}
</style>
