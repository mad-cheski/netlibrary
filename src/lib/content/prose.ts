import type { Component } from 'svelte';
import { DEFAULT_LOCALE, type Locale } from '#lib/i18n/locales.ts';

export type Prose = Record<string, Component>;

/** Each file is downloaded only by the pages that show it. */
const files = import.meta.glob<Component>(['./*/*.md', '../programs/*/*.md'], { import: 'default' });

/** Sections drawn from data.ts, which need no Markdown file. */
const FROM_DATA = ['header', 'codes', 'references', 'more'];

/** A draft without a translation shows the English text. The tests refuse that in a published page. */
const loaderOf = (path: string, locale: Locale) =>
	(locale === DEFAULT_LOCALE ? undefined : files[`${path}.${locale}.md`]) ?? files[`${path}.md`];

async function loadProse(folder: string, sections: readonly { id: string }[], locale: Locale): Promise<Prose> {
	const loaded = await Promise.all(
		sections.map(async ({ id }): Promise<[string, Component][]> => {
			const load = loaderOf(`${folder}/${id}`, locale);
			if (load) return [[id, await load()]];
			if (FROM_DATA.includes(id)) return [];
			throw new Error(`${folder} needs a ${id}.md file`);
		})
	);
	return Object.fromEntries(loaded.flat());
}

/** The Markdown files of a protocol, by the id of their section. */
export const loadProtocolProse = (slug: string, sections: readonly { id: string }[], locale: Locale) =>
	loadProse(`./${slug}`, sections, locale);

/** The Markdown files of a program, by the id of their section. */
export const loadProgramProse = (slug: string, sections: readonly { id: string }[], locale: Locale) =>
	loadProse(`../programs/${slug}`, sections, locale);
