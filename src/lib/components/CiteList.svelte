<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import Cite from './Cite.svelte';

	let { cites }: { cites: Citation[] } = $props();
</script>

<span class="cites">
	{#each cites as cite, i (i)}<Cite {...cite} />{/each}
</span>

<style>
	.cites {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0 0.9rem;
	}
</style>
