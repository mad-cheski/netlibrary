<script lang="ts">
	import ProtocolPage from '#lib/components/ProtocolPage.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.protocol.name}: {data.protocol.fullName} | Netlibrary</title>
	<meta name="description" content={data.protocol.summary} />
</svelte:head>

<!-- Remount per protocol and language, so the selected header field starts fresh. -->
{#key data.protocol}
	<ProtocolPage library={data.library} protocol={data.protocol} prose={data.prose} />
{/key}
