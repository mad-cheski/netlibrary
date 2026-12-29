<script lang="ts">
	import WikiLayout from '#lib/components/WikiLayout.svelte';
	import { LAYERS } from '#lib/content/layers.ts';
	import { protocolPath, PROTOCOLS_PATH } from '#lib/content/links.ts';
	import { protocolsInLayer } from '#lib/content/protocols.ts';
	import { sectionsOf } from '#lib/content/sections.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const groups = [...LAYERS]
		.reverse()
		.map(({ id, position, name }) => ({
			title: `${position}: ${name}`,
			items: protocolsInLayer(id).map((protocol) => ({
				title: `${protocol.name}${protocol.draft ? ' (draft)' : ''}`,
				href: protocolPath(protocol.slug),
				layer: id,
				sections: sectionsOf(protocol)
			}))
		}))
		.filter(({ items }) => items.length > 0);
</script>

<WikiLayout label="Protocols" index={{ title: 'All protocols', href: PROTOCOLS_PATH }} {groups}>
	{@render children()}
</WikiLayout>
