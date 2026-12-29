<script lang="ts">
	let { links }: { links: { title: string; href: string }[] } = $props();
</script>

{#each links as { title, href }, i (href)}{i > 0 ? ', ' : ''}<a {href}>{title}</a>{/each}
