<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import { PROTOCOLS_PATH } from '#lib/content/links.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip" href="#content">Skip to content</a>

<header>
	<a class="brand" href="/">Netlibrary</a>
	<nav aria-label="Main">
		<a
			href={PROTOCOLS_PATH}
			aria-current={page.url.pathname.startsWith(PROTOCOLS_PATH) ? 'true' : undefined}
		>
			Protocols
		</a>
	</nav>
</header>

<main id="content" tabindex="-1">
	{@render children()}
</main>

<footer>
	<p>
		Netlibrary explains protocols in plain language. The RFCs are the authority: if this site and an
		RFC disagree, trust the RFC.
	</p>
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
</style>
