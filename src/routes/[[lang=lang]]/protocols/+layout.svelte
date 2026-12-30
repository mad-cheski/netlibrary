<script lang="ts">
	import WikiLayout from '#lib/components/WikiLayout.svelte';
	import { protocolsInLayer } from '#lib/content/library.ts';
	import { protocolPath, PROTOCOLS_PATH } from '#lib/content/links.ts';
	import { sectionsOf } from '#lib/content/sections.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	const t = useText();
	const link = useLink();

	const groups = $derived(
		[...data.library.layers]
			.reverse()
			.map(({ id, position, name }) => ({
				title: `${position}: ${name}`,
				items: protocolsInLayer(data.library, id).map((protocol) => ({
					title: `${protocol.name}${protocol.draft ? ` ${t('(draft)')}` : ''}`,
					href: link(protocolPath(protocol.slug)),
					layer: id,
					sections: sectionsOf(protocol, data.library.locale)
				}))
			}))
			.filter(({ items }) => items.length > 0)
	);
</script>

<WikiLayout label={t('Protocols')} index={{ title: t('All protocols'), href: link(PROTOCOLS_PATH) }} {groups}>
	{@render children()}
</WikiLayout>
