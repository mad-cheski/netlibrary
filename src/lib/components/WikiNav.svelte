<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { LAYERS } from '#lib/content/layers.ts';
	import { protocolPath, PROTOCOLS_PATH } from '#lib/content/links.ts';
	import { protocolsInLayer } from '#lib/content/protocols.ts';
	import { sectionsOf } from '#lib/content/sections.ts';
	import { readingSection } from './reading-section.ts';

	const current = $derived(page.url.pathname);
	const sections = $derived(page.data.protocol ? sectionsOf(page.data.protocol) : []);
	const layers = [...LAYERS]
		.reverse()
		.map((layer) => ({ ...layer, protocols: protocolsInLayer(layer.id) }))
		.filter(({ protocols }) => protocols.length > 0);

	/** Only matters on small screens, where the list starts folded. */
	let open = $state(false);

	/** The section on screen, with its page: every protocol uses the same section ids. */
	let seen = $state.raw<{ path: string; id?: string }>();
	const reading = $derived(seen?.path === current ? seen.id : undefined);

	function updateReading() {
		const positions = sections.flatMap(({ id }) => {
			const element = document.getElementById(id);
			return element ? [{ id, top: element.getBoundingClientRect().top }] : [];
		});
		const { scrollHeight } = document.documentElement;
		const id = readingSection(positions, {
			viewport: innerHeight,
			remaining: scrollHeight - innerHeight - scrollY
		});
		seen = { path: current, id };
	}

	afterNavigate(updateReading);

	/** Scrolls the list, never the page, when the highlighted link is out of the list's view. */
	function keepInView(link: HTMLElement) {
		const list = link.closest('.list');
		if (!list) return;
		const linkBox = link.getBoundingClientRect();
		const listBox = list.getBoundingClientRect();
		const above = linkBox.top - listBox.top;
		const below = linkBox.bottom - listBox.bottom;
		if (above < 0) list.scrollTop += above;
		else if (below > 0) list.scrollTop += below;
	}
</script>

<svelte:window onscroll={updateReading} onresize={updateReading} />

<nav aria-label="Protocols">
	<button type="button" aria-expanded={open} aria-controls="wiki-nav" onclick={() => (open = !open)}>
		{open ? 'Hide contents' : 'Show contents'}
	</button>
	<div id="wiki-nav" class={['list', open && 'open']}>
		<a class="all" href={PROTOCOLS_PATH} aria-current={current === PROTOCOLS_PATH ? 'page' : undefined}>
			All protocols
		</a>
		{#each layers as layer (layer.id)}
			<div data-layer={layer.id}>
				<p>{layer.position}: {layer.name}</p>
				<ul>
					{#each layer.protocols as protocol (protocol.slug)}
						<li>
							<a
								class="protocol"
								href={protocolPath(protocol.slug)}
								aria-current={current === protocolPath(protocol.slug) ? 'page' : undefined}
								onclick={() => (open = false)}
							>
								{protocol.name}{protocol.draft ? ' (draft)' : ''}
							</a>
							{#if current === protocolPath(protocol.slug)}
								<ul class="sections">
									{#each sections as section (section.id)}
										<li>
											<a
												href="#{section.id}"
												aria-current={section.id === reading ? 'location' : undefined}
												onclick={() => (open = false)}
												{@attach section.id === reading && keepInView}
											>
												{section.title}
											</a>
										</li>
									{/each}
								</ul>
							{/if}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</nav>

<style>
	.list {
		position: sticky;
		top: 1rem;
		display: grid;
		gap: 1.25rem;
		max-height: calc(100vh - 2rem);
		padding: 0.5rem 0.25rem 1rem 0;
		overflow-y: auto;
		line-height: 1.3;
	}

	button {
		display: none;
		width: 100%;
		padding: 0.7rem 1rem;
		border: 2px solid var(--ink);
		border-radius: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
	}

	p {
		margin-bottom: 0.3rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: block;
		padding: 0.3rem 0.75rem;
		text-decoration: none;
	}

	a:hover {
		background: var(--wire-tint, var(--panel));
	}

	.all,
	.protocol {
		font-weight: 650;
	}

	[aria-current] {
		background: var(--wire, var(--ink));
		color: var(--sheet);
	}

	[aria-current]:hover {
		background: var(--wire, var(--ink));
	}

	.sections {
		margin-bottom: 0.5rem;
		border-left: 4px solid var(--wire);
	}

	/* Lighter than the current page, with the layer's bar widened so color is not the only sign. */
	.sections [aria-current] {
		background: var(--wire-tint);
		box-shadow: inset 4px 0 0 var(--wire);
		color: var(--ink);
	}

	/* High contrast modes drop the tint and the bar. */
	@media (forced-colors: active) {
		.sections [aria-current] {
			background: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}
	}

	:focus-visible {
		outline-offset: -3px;
	}

	@media (max-width: 60rem) {
		button {
			display: block;
		}

		.list {
			position: static;
			display: none;
			max-height: none;
			margin-top: 0.75rem;
		}

		.list.open {
			display: grid;
		}
	}
</style>
