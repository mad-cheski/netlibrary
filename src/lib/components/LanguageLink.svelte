<script lang="ts">
	import { languageTag, type Locale } from '#lib/i18n/locales.ts';

	interface Props {
		locale: Locale;
		/** The name of the language, written in that language. */
		name: string;
		href: string;
	}

	let { locale, name, href }: Props = $props();

	const STRIPES = [0, 2, 4, 6, 8, 10, 12];
</script>

<!-- Drawn here, because Windows has no flags among its emoji. -->
<a {href} hreflang={languageTag(locale)} lang={languageTag(locale)}>
	<svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
		{#if locale === 'pt-br'}
			<path fill="#009739" d="M0 0h20v14H0z" />
			<path fill="#fedd00" d="M10 1.5 18.2 7 10 12.5 1.8 7z" />
			<circle fill="#012169" cx="10" cy="7" r="3" />
			<path fill="none" stroke="#fff" stroke-width=".6" d="M7.1 6.4c2-.5 4.2 0 5.7 1.4" />
		{:else}
			<path fill="#fff" d="M0 0h20v14H0z" />
			{#each STRIPES as y (y)}<path fill="#b22234" d="M0 {y * 1.077}h20v1.077H0z" />{/each}
			<path fill="#3c3b6e" d="M0 0h9v7.54H0z" />
		{/if}
	</svg>
	{name}
</a>

<style>
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding-block: 0.4rem;
		text-decoration: none;
	}

	a:hover {
		box-shadow: inset 0 -4px 0 var(--blue);
	}

	svg {
		outline: 1px solid var(--ink-soft);
		border-radius: 1px;
	}
</style>
