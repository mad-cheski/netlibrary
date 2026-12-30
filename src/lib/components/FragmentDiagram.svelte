<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { useLocale, useText } from '#lib/i18n/context.ts';
	import { languageTag } from '#lib/i18n/locales.ts';
	import { fragmentDatagram } from '#lib/packet/fragment.ts';
	import Diagram from './Diagram.svelte';
	import StepControls from './StepControls.svelte';
	import { stepState } from './step-player.ts';

	interface Props {
		totalLength: number;
		mtu: number;
		caption: string;
		cites: Citation[];
	}

	let { totalLength, mtu, caption, cites }: Props = $props();
	const locale = useLocale();
	const t = useText();

	const HEADER_BYTES = 20;
	/** Time to follow a piece on its way down and read its three numbers. */
	const STEP_MS = 4000;

	let current = $state<number>();
	const dataBytes = $derived(totalLength - HEADER_BYTES);
	const fragments = $derived(fragmentDatagram(totalLength, mtu));
	const percent = (bytes: number) => `${(bytes / dataBytes) * 100}%`;
	const format = (value: number) => value.toLocaleString(languageTag(locale()));
</script>

<Diagram {caption} {cites} minWidth="34rem">
	<StepControls
		steps={fragments.map((_, i) => t('Fragment {number}', { number: i + 1 }))}
		durations={fragments.map(() => STEP_MS)}
		bind:current
	/>
	<p class="label">
		{t('Original packet, {total} bytes ({header} header + {data} data)', {
			total: format(totalLength),
			header: HEADER_BYTES,
			data: format(dataBytes)
		})}
	</p>
	<div class="bar original">
		{#if current !== undefined}
			<div
				class="piece"
				style:left={percent(fragments[current].offsetBytes)}
				style:width={percent(fragments[current].dataBytes)}
			></div>
		{/if}
		<span>{t('Bytes 0 to {last}', { last: format(dataBytes - 1) })}</span>
	</div>

	<p class="label">{t('Split for a link that carries at most {mtu} bytes', { mtu: format(mtu) })}</p>
	<ol>
		{#each fragments as fragment, i (fragment.offsetBytes)}
			<li class="row" data-step={stepState(current, i)} aria-current={current === i ? 'step' : undefined}>
				<div
					class="bar"
					data-follow={current === i || undefined}
					style:margin-left={percent(fragment.offsetBytes)}
					style:width={percent(fragment.dataBytes)}
				>
					{t('Fragment {number}', { number: i + 1 })}
				</div>
				<dl style:margin-left={i === fragments.length - 1 ? 'auto' : percent(fragment.offsetBytes)}>
					<div><dt>{t('Total length')}</dt><dd>{format(fragment.dataBytes + HEADER_BYTES)}</dd></div>
					<div><dt>{t('Offset')}</dt><dd>{fragment.offsetUnits}</dd></div>
					<div><dt>MF</dt><dd>{fragment.moreFragments ? 1 : 0}</dd></div>
				</dl>
			</li>
		{/each}
	</ol>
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
		position: relative;
		margin-bottom: 1.6rem;
		background: var(--ink);
	}

	.original span {
		position: relative;
	}

	/* The part of the packet that goes into the current fragment. */
	.piece {
		position: absolute;
		inset-block: 0;
		background: var(--wire);
	}

	ol {
		margin: 0;
		padding: 0;
		list-style: none;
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

	@media (prefers-reduced-motion: no-preference) {
		[data-step='now'] .bar {
			animation: drop 0.9s 0.3s ease-in backwards;
		}

		[data-step='now'] dl {
			animation: fade-in 0.4s 1.2s backwards;
		}
	}

	@keyframes drop {
		from {
			opacity: 0;
			translate: 0 -4rem;
		}
	}

	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}
</style>
