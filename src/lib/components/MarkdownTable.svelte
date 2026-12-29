<script lang="ts">
	import type { Snippet } from 'svelte';

	/** Used for every Markdown table, so a wide one scrolls instead of stretching the page. */
	let { children }: { children?: Snippet } = $props();
</script>

<div class="scroll">
	<table>{@render children?.()}</table>
</div>

<style>
	.scroll {
		margin-block: 0.5rem 1.5rem;
		overflow-x: auto;
	}
</style>
