import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { countCitationMarkers, extractCitations, readContent } from '../scripts/citations';
import { getRfc } from '../src/lib/content/rfcs';
import { programSectionsOf } from '../src/lib/content/sections';
import type { ProgramData } from '../src/lib/content/types';

const PROGRAMS = fileURLToPath(new URL('../src/lib/programs', import.meta.url));
const dataFiles = import.meta.glob<ProgramData>('../src/lib/programs/*/data.ts', { eager: true, import: 'default' });
const programs = Object.entries(dataFiles).map(([path, data]) => ({ ...data, slug: path.split('/').at(-2) ?? '' }));

test('gives every program its own place in the list', () => {
	expect(new Set(programs.map(({ order }) => order)).size).toBe(programs.length);
});

describe.each(programs)('$name', (program) => {
	const folder = `${PROGRAMS}/${program.slug}`;
	const files = readContent(folder);
	const sourceOf = (file: string) => files.find((candidate) => candidate.file === file)?.source ?? '';
	/** The text in the order in which the reader sees it. */
	const text = program.outline.map(({ id }) => sourceOf(`${id}.md`)).join('\n');

	test('has one Markdown file for each section, and no other', () => {
		const written = files.filter(({ file }) => file.endsWith('.md')).map(({ file }) => file);
		expect(written.sort()).toEqual(program.outline.map(({ id }) => `${id}.md`).sort());
		const ids = programSectionsOf(program).map(({ id }) => id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	test('shows every file, whole', () => {
		const shown = [...text.matchAll(/src=\.\/([^\s#]+)$/gm)].map(([, file]) => file);
		expect(shown.sort()).toEqual(globSync('*.{c,mjs,txt}', { cwd: folder }).sort());
	});

	// Each step shows lines of the file by number, so a change in the program can shift what a step shows.
	test.each(globSync('*.{c,mjs}', { cwd: folder }))('explains every line of %s once', (file) => {
		const lines = readFileSync(`${folder}/${file}`, 'utf8').trimEnd().split('\n');
		const shown = [...text.matchAll(/src=\.\/(\S+)#L(\d+)-L(\d+)/g)]
			.filter(([, name]) => name === file)
			.map(([, , from, to]) => ({ from: Number(from), to: Number(to) }));
		const covered = shown.flatMap(({ from, to }) => Array.from({ length: to - from + 1 }, (_, i) => from + i));

		expect(new Set(covered).size).toBe(covered.length);
		expect(covered).toEqual(expect.arrayContaining(lines.flatMap((line, i) => (line === '' ? [] : [i + 1]))));
		for (const { from, to } of shown) {
			expect(lines[from - 2] ?? '', `line before ${from}`).toBe('');
			expect(lines[to] ?? '', `line after ${to}`).toBe('');
		}
	});

	test('takes every C and JavaScript block from a file', () => {
		expect([...text.matchAll(/^```(?:c|js)\b(?!.*src=).*$/gm)]).toEqual([]);
	});

	test('cites only RFCs that the site knows, in a form that the citation checker can read', () => {
		expect(extractCitations(text).length).toBe(countCitationMarkers(text));
		extractCitations(text).forEach(({ rfc }) => getRfc(rfc));
	});
});
