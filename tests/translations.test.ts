import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { extractCitations } from '../scripts/citations';
import { hashOf, markTranslated, sourceHashOf } from '../scripts/translations';
import { LAYERS } from '../src/lib/content/layers';
import { SOCKETS } from '../src/lib/content/sockets';
import {
	translateLayer,
	translateNamed,
	translateProgram,
	translateProtocol,
	translatorFor,
	type Catalog
} from '../src/lib/content/translate';
import type { ProgramData, ProtocolData } from '../src/lib/content/types';

const LIBRARY = fileURLToPath(new URL('../src/lib', import.meta.url));
const read = (path: string) => readFileSync(`${LIBRARY}/${path}`, 'utf8');
const readCatalog = (folder: string): Catalog => JSON.parse(read(`${folder}/pt-br.json`));

const protocolFiles = import.meta.glob<ProtocolData>('../src/lib/content/*/data.ts', { eager: true, import: 'default' });
const programFiles = import.meta.glob<ProgramData>('../src/lib/programs/*/data.ts', { eager: true, import: 'default' });
const folderOf = (path: string) => path.replace('../src/lib/', '').replace('/data.ts', '');
const published = Object.entries(protocolFiles).filter(([, { draft }]) => !draft);

/** Every text that a translation asks for. Names of codes are apart, because they may stay in English. */
function textsOf(translate: (text: (source: string) => string, name: (source: string) => string) => unknown) {
	const texts = new Set<string>();
	const names = new Set<string>();
	const collect = (into: Set<string>) => (source: string) => {
		into.add(source);
		return source;
	};
	translate(collect(texts), collect(names));
	return { texts: [...texts], names: [...names] };
}

/** Texts that are written the same in both languages. */
const SHARED = new Set([
	'Bit', 'Bits', 'Checksum', 'Checksums', 'EtherType', 'Flags', 'Neighbor Discovery', 'Offset', 'Opcode',
	'Ping', 'Res', 'Streams', 'Traceroute', 'Ver', 'chaddr', 'ciaddr', 'file', 'giaddr', 'siaddr', 'sname',
	'xid', 'yiaddr'
]);

/** Such as "20 bytes". */
const SIZE = /^\d+ (?:bits|bytes?)$/;

const folders = [
	...published.map(([path, data]) => ({
		folder: folderOf(path),
		...textsOf((text, name) => translateProtocol(data, text, name))
	})),
	...Object.entries(programFiles).map(([path, data]) => ({
		folder: folderOf(path),
		...textsOf((text) => translateProgram(data, text))
	})),
	{
		folder: 'content',
		...textsOf((text) => {
			LAYERS.forEach((layer) => translateLayer(layer, text));
			SOCKETS.forEach((socket) => translateNamed(socket, text));
		})
	}
];

describe.each(folders)('the Portuguese texts of $folder', ({ folder, texts, names }) => {
	const catalog = readCatalog(folder);

	test('cover every English text of the data', () => {
		const needed = texts.filter((text) => /[a-z]{2}/.test(text));
		expect(needed.filter((text) => !(text in catalog))).toEqual([]);
	});

	test('translate nothing that is no longer there', () => {
		const known = new Set([...texts, ...names]);
		expect(Object.keys(catalog).filter((text) => !known.has(text))).toEqual([]);
	});

	test('are in Portuguese, except for the words that both languages share', () => {
		const same = Object.entries(catalog).filter(([english, portuguese]) => english === portuguese);
		expect(same.map(([english]) => english).filter((text) => !SHARED.has(text) && !SIZE.test(text))).toEqual([]);
	});
});

describe.each(published)('the Portuguese tables of %s', (path, data) => {
	const catalog = readCatalog(folderOf(path));

	test('leave no value in English', () => {
		const values = data.codeSection.tables.flatMap(({ codes }) => codes.map(({ value }) => value));
		const words = values.filter((value) => /^[^:]*[a-z]{2}[^:]*$/.test(value));
		expect(words.filter((value) => !(value in catalog))).toEqual([]);
	});

	test('leave the abbreviation of a field to the page, which adds it', () => {
		const repeated = data.header.filter(({ name, short }) => short && catalog[name]?.includes(`(${short})`));
		expect(repeated.map(({ name }) => name)).toEqual([]);
	});
});

const isEnglish = (file: string) => !file.endsWith('.pt-br.md');
const pages = folders.flatMap(({ folder }) => globSync(`${folder}/*.md`, { cwd: LIBRARY })).filter(isEnglish);

const matches = (source: string, pattern: RegExp) => [...source.matchAll(pattern)].map(([whole]) => whole).sort();

describe.each(pages)('the Portuguese page of %s', (file) => {
	const english = read(file);
	const portuguese = read(file.replace(/\.md$/, '.pt-br.md'));

	test('was translated from the current English text', () => {
		expect(
			sourceHashOf(portuguese),
			'the English text changed: update the translation, then run npm run translated'
		).toBe(hashOf(english));
	});

	test('cites the same sections and shows the same code', () => {
		expect(extractCitations(portuguese)).toEqual(extractCitations(english));
		expect(matches(portuguese, /^```.*$/gm)).toEqual(matches(english, /^```.*$/gm));
	});

	test('has no Markdown in the text of its diagrams, which would show the symbols', () => {
		const properties = matches(portuguese, /\b(?:caption|message|note|next|event|answer|then)(?:=|: )(?:"[^"]*"|'[^']*')/g);
		expect(properties.filter((text) => /[*`]/.test(text))).toEqual([]);
	});

	test('has the same links, which stay in Portuguese', () => {
		const links = /\]\([^)]*\)/g;
		const localized = english.replace(/\]\((\/(?:protocols|programs))/g, '](/pt-br$1');
		expect(matches(portuguese, links)).toEqual(matches(localized, links));
	});
});

test('no Portuguese file is left without its English original', () => {
	const files = globSync('{content,programs}/*/*.md', { cwd: LIBRARY });
	const originals = files.filter((file) => !isEnglish(file)).map((file) => file.replace('.pt-br.md', '.md'));
	expect(files.filter(isEnglish)).toEqual(expect.arrayContaining(originals));
});

test('a translation is marked again without repeating the mark', () => {
	const once = markTranslated('Texto', 'Text');
	expect(sourceHashOf(once)).toBe(hashOf('Text'));
	expect(markTranslated(once, 'New text')).toBe(`<!-- source: ${hashOf('New text')} -->\n\nTexto`);
});

test('a text without a translation stays in English', () => {
	const translate = translatorFor({ Layer: 'Camada' });
	expect(translate('Layer')).toBe('Camada');
	expect(translate('Something new')).toBe('Something new');
});
