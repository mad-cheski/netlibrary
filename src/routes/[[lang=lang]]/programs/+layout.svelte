<script lang="ts">
	import WikiLayout from '#lib/components/WikiLayout.svelte';
	import { programPath, PROGRAMS_PATH } from '#lib/content/links.ts';
	import { programsWithSocket } from '#lib/content/library.ts';
	import { programSectionsOf } from '#lib/content/sections.ts';
	import { useLink, useText } from '#lib/i18n/context.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	const t = useText();
	const link = useLink();

	const groups = $derived(
		data.library.sockets.map(({ id, name }) => ({
			title: name,
			items: programsWithSocket(data.library, id).map((program) => ({
				title: program.name,
				href: link(programPath(program.slug)),
				layer: program.layer,
				sections: programSectionsOf(program, data.library.locale)
			}))
		}))
	);
</script>

<WikiLayout label={t('Programs')} index={{ title: t('All programs'), href: link(PROGRAMS_PATH) }} {groups}>
	{@render children()}
</WikiLayout>
