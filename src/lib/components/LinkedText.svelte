<script lang="ts">
	import { splitLinks } from '#lib/content/linked-text.ts';

	/** Text with links written as [Type 8](#code-echo-request). */
	let { text }: { text: string } = $props();
</script>

{#each splitLinks(text) as part, i (i)}{#if part.href}<a href={part.href}>{part.text}</a>{:else}{part.text}{/if}{/each}

<style>
	a {
		color: inherit;
	}
</style>
