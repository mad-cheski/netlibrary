<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Citation } from '#lib/content/types.ts';
	import { plainText } from '#lib/content/linked-text.ts';
	import CiteList from './CiteList.svelte';
	import LinkedText from './LinkedText.svelte';

	interface Props {
		caption: string;
		cites: Citation[];
		/** Narrowest width at which the drawing stays readable. Below it, the drawing scrolls. */
		minWidth?: string;
		children: Snippet;
	}

	let { caption, cites, minWidth = '0', children }: Props = $props();
</script>

<figure>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (lets keyboard users scroll wide drawings) -->
	<div class="drawing" tabindex={minWidth === '0' ? undefined : 0} role="group" aria-label={plainText(caption)}>
		<div style:min-width={minWidth}>{@render children()}</div>
	</div>
	<figcaption><LinkedText text={caption} /> <CiteList {cites} /></figcaption>
</figure>

<style>
	figure {
		margin: 1.75rem 0 2.75rem;
	}

	.drawing {
		overflow-x: auto;
		padding: clamp(1rem, 3vw, 1.75rem);
		background: var(--panel);
	}

	@media (prefers-reduced-motion: no-preference) {
		.drawing {
			scroll-behavior: smooth;
		}
	}

	figcaption {
		max-width: var(--measure);
		margin-top: 0.7rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}
</style>
