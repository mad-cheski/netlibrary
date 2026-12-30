<script lang="ts">
	import { page } from '$app/state';
	import { PROTOCOLS_PATH } from '#lib/content/links.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';

	const t = useText();
	const link = useLink();

	/** SvelteKit's own message, always in English. It adds nothing to the title. */
	const DEFAULT_MESSAGE = 'Not Found';
</script>

<svelte:head>
	<title>{t('Page not found')} | Netlibrary</title>
</svelte:head>

<div class="error">
	<h1>{page.status === 404 ? t('This page does not exist') : t('This page failed to load')}</h1>
	{#if page.error && page.error.message !== DEFAULT_MESSAGE}<p>{page.error.message}</p>{/if}
	<p><a href={link(PROTOCOLS_PATH)}>{t('See every documented protocol')}</a></p>
</div>

<style>
	.error {
		display: grid;
		gap: 1rem;
		padding-block: 3rem;
	}
</style>
