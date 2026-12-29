<script lang="ts">
	import { page } from '$app/state';
	import { PROTOCOLS_PATH } from '#lib/content/links.ts';
</script>

<svelte:head>
	<title>Page not found | Netlibrary</title>
</svelte:head>

<div class="error">
	<h1>{page.status === 404 ? 'This page does not exist' : 'This page failed to load'}</h1>
	<p>{page.error?.message}</p>
	<p><a href={PROTOCOLS_PATH}>See every documented protocol</a></p>
</div>

<style>
	.error {
		display: grid;
		gap: 1rem;
		padding-block: 3rem;
	}
</style>
