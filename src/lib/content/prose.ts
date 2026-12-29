import type { Component } from 'svelte';

/** The Markdown files of one folder, by name without the extension. */
export function proseOf(files: Record<string, Component>, folder: string): Record<string, Component> {
	return Object.fromEntries(
		Object.entries(files)
			.filter(([path]) => path.startsWith(folder))
			.map(([path, content]) => [path.slice(folder.length, -'.md'.length), content])
	);
}
