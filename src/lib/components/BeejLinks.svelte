<script lang="ts">
	import { BEEJ_SECTIONS, beejUrl, type BeejSection } from '#lib/content/beej.ts';

	let { sections }: { sections: readonly BeejSection[] } = $props();
</script>

<ul>
	{#each sections as section (section)}
		<li><a href={beejUrl(section)}>{BEEJ_SECTIONS[section]}</a></li>
	{/each}
</ul>

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
</style>
