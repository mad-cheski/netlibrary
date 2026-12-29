<script lang="ts">
	import EntryList from '#lib/components/EntryList.svelte';
	import { programPath } from '#lib/content/links.ts';
	import { programsWithSocket, SOCKETS } from '#lib/content/programs.ts';
</script>

<svelte:head>
	<title>Programs | Netlibrary</title>
	<meta
		name="description"
		content="Small network programs in C and JavaScript, explained step by step, from a socket to HTTPS."
	/>
</svelte:head>

<h1>Programs</h1>
<p class="lead">
	Small, complete programs that put the protocols to work, explained step by step. Those in C need only the standard
	library and the calls of the operating system.
</p>
<p class="intro">
	They all start with a <strong>socket</strong>, the door between a program and the network. When you open one, you choose
	its type, and that decides how the data travels.
</p>

{#each SOCKETS as socket (socket.id)}
	<section>
		<h2>{socket.name}: <code>{socket.constant}</code></h2>
		<p class="intro">{socket.description}</p>
		<EntryList
			entries={programsWithSocket(socket.id).map(({ slug, name, language, summary, layer }) => ({
				title: name,
				href: programPath(slug),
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
