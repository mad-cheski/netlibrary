<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import type { BeejSection } from '#lib/content/beej.ts';
	import { useText } from '#lib/i18n/context.ts';
	import BeejLinks from './BeejLinks.svelte';
	import { codeLanguage, LANGUAGES } from './code-language.svelte.ts';

	interface Props {
		/** What the code does, such as "Reading from a stream". */
		title: string;
		c?: Snippet;
		js?: Snippet;
		/** Where Beej's Guide to Network Programming explains the same calls. */
		beej?: readonly BeejSection[];
	}

	/** Code for the explanation above it, folded until the reader asks for it. */
	let { title, c, js, beej = [] }: Props = $props();
	const t = useText();

	const id = $props.id();
	const versions = $derived(
		LANGUAGES.flatMap((language) => {
			const content = { c, js }[language.id];
			return content ? [{ ...language, content }] : [];
		})
	);
	const shown = $derived(
		(versions.find((version) => version.id === codeLanguage.preferred) ?? versions[0])?.id
	);

	onMount(codeLanguage.restore);
</script>

<details>
	<summary>
		<span class="label">{t('Implementation example')}</span>
		<span class="title">{title}</span>
		<span class="languages">{versions.map(({ name }) => name).join(', ')}</span>
	</summary>
	<div class="body">
		{#if versions.length > 1}
			<fieldset>
				<legend class="visually-hidden">{t('Language')}</legend>
				{#each versions as version (version.id)}
					<label class={{ 'is-selected': version.id === shown }}>
						<input
							class="visually-hidden"
							type="radio"
							name={id}
							checked={version.id === shown}
							onchange={() => codeLanguage.choose(version.id)}
						/>
						{version.name}
					</label>
				{/each}
			</fieldset>
		{/if}
		<!-- Every version stays in the page, so that copy buttons are added to all of them. -->
		{#each versions as version (version.id)}
			<div class="version" hidden={version.id !== shown}>{@render version.content()}</div>
		{/each}
		{#if beej.length > 0}
			<div class="more">
				<p>{t('To learn more, in Beej’s Guide to Network Programming:')}</p>
				<BeejLinks sections={beej} />
			</div>
		{/if}
	</div>
</details>

<style>
	details {
		margin-block: 1.5rem 2rem;
		border: 2px solid var(--rule);
	}

	summary {
		padding: 0.75rem 1.1rem;
		cursor: pointer;
	}

	summary:hover,
	details[open] > summary {
		background: var(--wire-tint);
	}

	.label {
		margin-right: 0.5rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	.title {
		font-weight: 650;
	}

	.languages {
		float: right;
		margin-left: 1rem;
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	.body {
		padding: 1.1rem;
	}

	fieldset {
		display: flex;
		margin: 0 0 1.1rem;
		padding: 0;
		border: 0;
	}

	label {
		position: relative;
		padding: 0.35rem 1rem;
		border: 2px solid var(--wire);
		font-weight: 600;
		cursor: pointer;
	}

	label + label {
		margin-left: -2px;
	}

	label:hover {
		background: var(--wire-tint);
	}

	label.is-selected {
		background: var(--wire);
		color: var(--sheet);
	}

	label:has(:focus-visible) {
		z-index: 1;
		outline: 3px solid var(--ink);
		outline-offset: 2px;
	}

	.version > :global(:is(p, ul, ol)) {
		max-width: var(--measure);
		margin-block: 0 1.1rem;
	}

	.version > :global(:last-child) {
		margin-bottom: 0;
	}

	.more {
		margin-top: 1.25rem;
		padding-top: 1rem;
		border-top: 2px solid var(--rule);
	}

	.more p {
		color: var(--ink-soft);
		font-size: var(--text-small);
	}

	/* On paper nobody can unfold it. */
	@media print {
		details::details-content {
			content-visibility: visible;
		}
	}
</style>
