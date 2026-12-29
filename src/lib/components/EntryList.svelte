<script lang="ts">
	import type { LayerId } from '#lib/content/types.ts';
	import Wire from './Wire.svelte';

	interface Entry {
		title: string;
		href: string;
		/** Small text below the title. */
		context: string;
		summary: string;
		layer: LayerId;
		striped?: boolean;
	}

	let { entries }: { entries: Entry[] } = $props();
</script>

<ul>
	{#each entries as { title, href, context, summary, layer, striped = false } (href)}
		<li data-layer={layer}>
			<div class="mark"><Wire {striped} /></div>
			<div>
				<h3><a {href}>{title}</a></h3>
				<p class="context">{context}</p>
			</div>
			<p>{summary}</p>
		</li>
	{/each}
</ul>

<style>
	ul {
		margin: 1rem 0 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		grid-template-columns: 3rem minmax(0, 2fr) minmax(0, 3fr);
		gap: 0.25rem 1.5rem;
		padding-block: 1.1rem;
		border-top: 1px solid var(--rule);
	}

	.mark {
		padding-top: 0.55rem;
	}

	h3 {
		font-size: 1.5rem;
	}

	.context {
		color: var(--ink-soft);
	}

	@media (max-width: 40rem) {
		li {
			grid-template-columns: 2rem minmax(0, 1fr);
		}

		li > p {
			grid-column: 2;
		}
	}
</style>
