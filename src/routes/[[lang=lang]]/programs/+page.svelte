<script lang="ts">
	import EntryList from '#lib/components/EntryList.svelte';
	import { programsWithSocket } from '#lib/content/library.ts';
	import { programPath } from '#lib/content/links.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = useText();
	const link = useLink();
</script>

<svelte:head>
	<title>{t('Programs')} | Netlibrary</title>
	<meta
		name="description"
		content={t('Small network programs in C and JavaScript, explained step by step, from a socket to HTTPS.')}
	/>
</svelte:head>

<h1>{t('Programs')}</h1>
<p class="lead">
	{t(
		'Small, complete programs that put the protocols to work, explained step by step. Those in C need only the standard library and the calls of the operating system.'
	)}
</p>
<p class="intro">
	{t('They all start with a')} <strong>socket</strong>{t(
		', the door between a program and the network. When you open one, you choose its type, and that decides how the data travels.'
	)}
</p>

{#each data.library.sockets as socket (socket.id)}
	<section>
		<h2>{socket.name}: <code>{socket.constant}</code></h2>
		<p class="intro">{socket.description}</p>
		<EntryList
			entries={programsWithSocket(data.library, socket.id).map(({ slug, name, language, summary, layer }) => ({
				title: name,
				href: link(programPath(slug)),
				context: language,
				summary,
				layer
			}))}
		/>
	</section>
{/each}

<style>
	.lead {
		max-width: 46ch;
		margin-block: 1.25rem;
		font-size: var(--text-lead);
		line-height: 1.45;
	}

	.intro {
		max-width: var(--measure);
	}

	section {
		padding-top: 3rem;
	}

	h2 {
		margin-bottom: 0.5rem;
	}
</style>
