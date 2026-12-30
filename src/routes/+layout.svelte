<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import LanguageLink from '#lib/components/LanguageLink.svelte';
	import { PROGRAMS_PATH, PROTOCOLS_PATH, SITE_ORIGIN } from '#lib/content/links.ts';
	import { provideLocale, useLink, useText } from '#lib/i18n/context.ts';
	import { DEFAULT_LOCALE, languageTag, localeOf, localized, LOCALES, unlocalized } from '#lib/i18n/locales.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const locale = $derived(localeOf(page.url.pathname));
	provideLocale(() => locale);
	const t = useText();
	const link = useLink();

	const areas = $derived([
		{ title: t('Protocols'), href: link(PROTOCOLS_PATH) },
		{ title: t('Programs'), href: link(PROGRAMS_PATH) }
	]);

	/** The English address of this page. A page that does not exist has no version in another language. */
	const path = $derived(page.error ? '/' : unlocalized(page.url.pathname));
	const otherLocales = $derived(LOCALES.filter(({ id }) => id !== locale));

	/** The section in the address. Sections have the same ids in every language, so the reader stays in the same one. */
	let hash = $state('');
	afterNavigate(({ to }) => (hash = to?.url.hash ?? ''));

	// The server writes the language in the page. This keeps it right when the reader moves to another language.
	$effect(() => {
		document.documentElement.lang = languageTag(locale);
	});
</script>

<!-- Links within the page change only the hash. -->
<svelte:window onhashchange={() => (hash = location.hash)} />

<svelte:head>
	<link rel="icon" href={favicon} />
	{#if !page.error}
		{#each LOCALES as { id, tag } (id)}
			<link rel="alternate" hreflang={tag} href="{SITE_ORIGIN}{localized(id, path)}" />
		{/each}
		<link rel="alternate" hreflang="x-default" href="{SITE_ORIGIN}{localized(DEFAULT_LOCALE, path)}" />
	{/if}
</svelte:head>

<a class="skip" href="#content">{t('Skip to content')}</a>

<header>
	<a class="brand" href={link('/')}>Netlibrary</a>
	<nav aria-label={t('Main')}>
		{#each areas as { title, href } (href)}
			<a {href} aria-current={page.url.pathname.startsWith(href) ? 'true' : undefined}>{title}</a>
		{/each}
		{#each otherLocales as { id, name } (id)}
			<LanguageLink locale={id} {name} href="{localized(id, path)}{hash}" />
		{/each}
	</nav>
</header>

<main id="content" tabindex="-1">
	{@render children()}
</main>

<footer>
	<p>
		{t(
			'Netlibrary explains protocols in plain language. The RFCs are the authority: if this site and an RFC disagree, trust the RFC.'
		)}
	</p>
	<p class="author">{t('© 2026 by Lou Walecheski')} (<a href="https://github.com/mad-cheski" rel="author">github.com/mad-cheski</a>)</p>
</footer>

<style>
	.skip {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 2;
		padding: 0.5rem 1rem;
		background: var(--ink);
		color: var(--sheet);
		translate: 0 -200%;
	}

	.skip:focus {
		translate: 0 0;
	}

	header,
	main,
	footer {
		max-width: var(--page);
		margin-inline: auto;
		padding-inline: var(--gutter);
	}

	header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 2rem;
		padding-block: 1.25rem;
	}

	.brand {
		font-size: 1.35rem;
		font-weight: 800;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
	}

	nav a {
		padding-block: 0.4rem;
		text-decoration: none;
	}

	nav a:hover,
	nav a[aria-current] {
		box-shadow: inset 0 -4px 0 var(--blue);
	}

	nav a[aria-current] {
		font-weight: 700;
	}

	main:focus {
		outline: none;
	}

	footer {
		margin-top: 5rem;
		padding-block: 2rem 3rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	footer p {
		max-width: var(--measure);
	}

	.author {
		margin-top: 0.75rem;
	}
</style>
