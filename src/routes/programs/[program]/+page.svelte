<script lang="ts">
	import ProgramPage from '#lib/components/ProgramPage.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.program.name} in {data.program.language}, step by step | Netlibrary</title>
	<meta name="description" content={data.program.summary} />
</svelte:head>

<ProgramPage program={data.program} />
