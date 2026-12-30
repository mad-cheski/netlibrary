<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { useText } from '#lib/i18n/context.ts';
	import Diagram from './Diagram.svelte';
	import StepControls from './StepControls.svelte';
	import { stepState } from './step-player.ts';

	interface Link {
		/** What the packet carries on this link. */
		rows: { label: string; value: string; changes?: boolean }[];
	}

	interface Props {
		/** Devices in order. There is one more device than there are links. */
		devices: { name: string; note?: string }[];
		links: Link[];
		/** A packet travels along the links, so the reader can play its way. */
		packet?: boolean;
		caption: string;
		cites: Citation[];
	}

	let { devices, links, packet = false, caption, cites }: Props = $props();
	const t = useText();

	let current = $state<number>();
	/** Each device is a step, together with the link that leaves it. */
	const texts = $derived(
		devices.map(({ name, note }, i) =>
			[name, note, ...(links[i]?.rows ?? []).map(({ label, value }) => `${label} ${value}`)].filter(Boolean).join(', ')
		)
	);
</script>

<Diagram {caption} {cites}>
	{#if packet}<StepControls steps={texts} bind:current />{/if}
	<ol>
		{#each devices as device, i (device.name)}
			<li data-step={stepState(current, i)} aria-current={current === i ? 'step' : undefined}>
				<div class="device">
					<strong>{device.name}</strong>
					{#if device.note}<span>{device.note}</span>{/if}
				</div>
				{#if links[i]}
					<dl>
						{#each links[i].rows as row (row.label)}
							<div class={{ changes: row.changes }}>
								<dt>{row.label}</dt>
								<dd>{row.value}{#if row.changes}<span class="visually-hidden">{' '}{t('(changed)')}</span>{/if}</dd>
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

	/* The packet on its way to the next device. */
	[data-step='now'] dl::before {
		content: '';
		position: absolute;
		left: -15px;
		z-index: 1;
		width: 26px;
		height: 18px;
		border: 3px solid var(--sheet);
		background: var(--ink);
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		[data-step='now'] dl::before {
			animation: descend 1.8s 0.5s ease-in-out;
		}

		[data-step='now'] .changes dd {
			animation: flash 0.5s 2 alternate;
		}
	}

	@keyframes descend {
		from {
			top: 0;
			opacity: 1;
		}

		to {
			top: calc(100% - 18px);
			opacity: 1;
		}
	}

	@keyframes flash {
		to {
			background: var(--ink);
		}
	}
</style>
