import type { Layer, OutlineItem, ProgramData, ProtocolData } from './types';
import { codeAnchor, tableAnchor } from './links';

/** Gives the translation of one text. */
export type Translator = (text: string) => string;

/** English text and its translation, from the `pt-br.json` file of a folder. */
export type Catalog = Readonly<Record<string, string>>;

/** Text that a draft has not translated yet stays in English. The tests refuse that in a published page. */
export const translatorFor =
	(catalog: Catalog = {}): Translator =>
	(text) =>
		catalog[text] ?? text;

const translateItem = (item: OutlineItem, tr: Translator): OutlineItem =>
	typeof item === 'string' ? item : { ...item, title: tr(item.title) };

/** Names of codes stay in English, as in the RFCs and in other tools, unless the catalog has a translation. */
export function translateProtocol<T extends ProtocolData>(data: T, tr: Translator, nameOf: Translator = tr): T {
	return {
		...data,
		summary: tr(data.summary),
		facts: data.facts.map(({ label, value }) => ({ label: tr(label), value: tr(value) })),
		outline: data.outline.map((item) => translateItem(item, tr)),
		headerTitle: tr(data.headerTitle),
		headerIntro: tr(data.headerIntro),
		header: data.header.map((field) => ({
			...field,
			name: tr(field.name),
			...(field.short && { short: tr(field.short) }),
			...(field.size && { size: tr(field.size) }),
			summary: tr(field.summary),
			detail: tr(field.detail),
			aliases: [field.name, ...(field.short ? [field.short] : [])]
		})),
		codeSection: {
			title: tr(data.codeSection.title),
			tables: data.codeSection.tables.map((table) => ({
				// Links point to the anchors of the English page, which are the same in every language.
				anchor: tableAnchor(table.title),
				title: tr(table.title),
				valueLabel: tr(table.valueLabel),
				intro: tr(table.intro),
				codes: table.codes.map((code) => ({
					...code,
					anchor: codeAnchor(code.name),
					name: nameOf(code.name),
					value: nameOf(code.value),
					meaning: tr(code.meaning),
					aliases: [code.name]
				}))
			}))
		},
		references: data.references.map(({ rfc, role }) => ({ rfc, role: tr(role) })),
		...(data.otherStandards && {
			otherStandards: data.otherStandards.map(({ name, note }) => ({ name, note: tr(note) }))
		})
	};
}

export const translateProgram = <T extends ProgramData>(data: T, tr: Translator): T => ({
	...data,
	name: tr(data.name),
	summary: tr(data.summary),
	outline: data.outline.map((topic) => ({ ...topic, title: tr(topic.title) }))
});

/** For the layers and the kinds of socket. */
export const translateNamed = <T extends { name: string; description: string }>(item: T, tr: Translator): T => ({
	...item,
	name: tr(item.name),
	description: tr(item.description)
});

export const translateLayer = (layer: Layer, tr: Translator): Layer => ({
	...translateNamed(layer, tr),
	position: tr(layer.position)
});
