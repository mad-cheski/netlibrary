<script lang="ts">
	import type { Snippet } from 'svelte';

	/** Spacing and line length for the text of a Markdown file. */
	let { children }: { children: Snippet } = $props();
</script>

<div class="prose">{@render children()}</div>

<style>
	.prose > :global(:is(p, ul, ol)) {
		max-width: var(--measure);
		margin-block: 0 1.1rem;
	}

	.prose > :global(:is(ul, ol)) {
		padding-left: 1.4rem;
	}

	.prose > :global(ul > li),
	.prose > :global(ol > li) {
		margin-bottom: 0.35rem;
	}

	.prose > :global(h3) {
		margin: 2.25rem 0 0.6rem;
	}
</style>
