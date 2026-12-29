<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { fragmentDatagram } from '#lib/packet/fragment.ts';
	import Diagram from './Diagram.svelte';

	interface Props {
		totalLength: number;
		mtu: number;
		caption: string;
		cites: Citation[];
	}

	let { totalLength, mtu, caption, cites }: Props = $props();

	const HEADER_BYTES = 20;
	const dataBytes = $derived(totalLength - HEADER_BYTES);
	const fragments = $derived(fragmentDatagram(totalLength, mtu));
	const percent = (bytes: number) => `${(bytes / dataBytes) * 100}%`;
	const format = (value: number) => value.toLocaleString('en-US');
</script>

<Diagram {caption} {cites} minWidth="34rem">
	<p class="label">Original packet, {format(totalLength)} bytes ({HEADER_BYTES} header + {format(dataBytes)} data)</p>
	<div class="bar original">Bytes 0 to {format(dataBytes - 1)}</div>

	<p class="label">Split for a link that carries at most {format(mtu)} bytes</p>
	{#each fragments as fragment, i (fragment.offsetBytes)}
		<div class="row">
			<div
				class="bar"
				style:margin-left={percent(fragment.offsetBytes)}
				style:width={percent(fragment.dataBytes)}
			>
				Fragment {i + 1}
			</div>
			<dl style:margin-left={i === fragments.length - 1 ? 'auto' : percent(fragment.offsetBytes)}>
				<div><dt>Total length</dt><dd>{format(fragment.dataBytes + HEADER_BYTES)}</dd></div>
				<div><dt>Offset</dt><dd>{fragment.offsetUnits}</dd></div>
				<div><dt>MF</dt><dd>{fragment.moreFragments ? 1 : 0}</dd></div>
			</dl>
		</div>
	{/each}
</Diagram>

<style>
	.label {
		margin-bottom: 0.4rem;
		font-weight: 600;
	}

	.bar {
		padding: 0.6rem 0.8rem;
		background: var(--wire);
		color: var(--sheet);
		font-weight: 600;
		line-height: 1.2;
	}

	.original {
		margin-bottom: 1.6rem;
		background: var(--ink);
	}

	.row {
		display: grid;
		margin-bottom: 1rem;
	}

	dl {
		display: flex;
		gap: 1.1rem;
		width: fit-content;
		margin-block: 0.35rem 0;
		font-size: var(--text-small);
	}

	dl div {
		display: flex;
		gap: 0.35rem;
	}

	dt {
		color: var(--ink-soft);
	}

	dd {
		margin: 0;
		font-family: var(--mono);
	}
</style>
