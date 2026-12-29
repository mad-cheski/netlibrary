<script lang="ts">
	import WikiNav from '#lib/components/WikiNav.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="wiki">
	<WikiNav />
	<div class="content">{@render children()}</div>
</div>

<style>
	.wiki {
		display: grid;
		grid-template-columns: 13rem minmax(0, 1fr);
		gap: 1.5rem clamp(2rem, 4vw, 4rem);
	}

	@media (max-width: 60rem) {
		.wiki {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
