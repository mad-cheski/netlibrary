<script lang="ts">
	import ProgramPage from '#lib/components/ProgramPage.svelte';
	import { useText } from '#lib/i18n/context.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = useText();
</script>

<svelte:head>
	<title>
		{t('{name} in {language}, step by step', { name: data.program.name, language: data.program.language })} | Netlibrary
	</title>
	<meta name="description" content={data.program.summary} />
</svelte:head>

<!-- Remount per program and language, so the copy buttons are added to the new code. -->
{#key data.program}
	<ProgramPage library={data.library} program={data.program} prose={data.prose} />
{/key}
