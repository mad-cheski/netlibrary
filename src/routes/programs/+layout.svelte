<script lang="ts">
	import WikiLayout from '#lib/components/WikiLayout.svelte';
	import { programPath, PROGRAMS_PATH } from '#lib/content/links.ts';
	import { programsWithSocket, SOCKETS } from '#lib/content/programs.ts';
	import { programSectionsOf } from '#lib/content/sections.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const groups = SOCKETS.map(({ id, name }) => ({
		title: name,
		items: programsWithSocket(id).map((program) => ({
			title: program.name,
			href: programPath(program.slug),
			layer: program.layer,
			sections: programSectionsOf(program)
		}))
	}));
</script>

<WikiLayout label="Programs" index={{ title: 'All programs', href: PROGRAMS_PATH }} {groups}>
	{@render children()}
</WikiLayout>
