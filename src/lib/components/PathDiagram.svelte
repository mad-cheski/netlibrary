<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import Diagram from './Diagram.svelte';

	interface Link {
		/** What the packet carries on this link. */
		rows: { label: string; value: string; changes?: boolean }[];
	}

	interface Props {
		/** Devices in order. There is one more device than there are links. */
		devices: { name: string; note?: string }[];
		links: Link[];
		caption: string;
		cites: Citation[];
	}

	let { devices, links, caption, cites }: Props = $props();
</script>

<Diagram {caption} {cites}>
	<ol>
		{#each devices as device, i (device.name)}
			<li>
				<div class="device">
					<strong>{device.name}</strong>
					{#if device.note}<span>{device.note}</span>{/if}
				</div>
				{#if links[i]}
					<dl>
						{#each links[i].rows as row (row.label)}
							<div class={{ changes: row.changes }}>
								<dt>{row.label}</dt>
								<dd>{row.value}{#if row.changes}<span class="visually-hidden"> (changed)</span>{/if}</dd>
							</div>
						{/each}
					</dl>
				{/if}
			</li>
		{/each}
	</ol>
</Diagram>

<style>
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.device {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0 0.8rem;
		padding: 0.5rem 0.9rem;
		background: var(--ink);
		color: var(--sheet);
	}

	.device span {
		font-size: var(--text-small);
	}

	dl {
		position: relative;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(13.5rem, 100%), 1fr));
		gap: 0.5rem 1rem;
		margin: 0 0 0 1.4rem;
		padding: 1rem 0 1.2rem 1.6rem;
		border-left: 4px solid var(--wire);
	}

	dl::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: -10px;
		width: 16px;
		height: 14px;
		background: var(--wire);
		clip-path: polygon(0 0, 100% 0, 50% 100%);
	}

	dt {
		color: var(--ink-soft);
		font-size: var(--text-small);
		line-height: 1.3;
	}

	dd {
		margin: 0;
		font-family: var(--mono);
		font-size: 0.95rem;
	}

	.changes dd {
		width: fit-content;
		padding-inline: 0.35rem;
		margin-left: -0.35rem;
		background: var(--wire);
		color: var(--sheet);
	}
</style>
