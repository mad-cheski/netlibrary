import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		mdsvex({ extensions: ['.md'], components: '#lib/components/markdown.ts' }),
		sveltekit({
			extensions: ['.svelte', '.md'],
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') || filename.endsWith('.md')
						? undefined
						: true
			},
			// Hosts such as GitHub Pages and Netlify serve this file for unknown addresses.
			adapter: adapter({ fallback: '404.html' })
		})
	],
	test: {
		include: ['tests/**/*.test.ts']
	}
});
