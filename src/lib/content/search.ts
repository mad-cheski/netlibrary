import { codeAnchor, fieldAnchor, programPath, protocolPath } from './links';
import type { ProgramData, ProtocolData } from './types';

type Searchable = Pick<ProtocolData, 'name' | 'fullName' | 'summary' | 'header' | 'codeSection'> & {
	slug: string;
};

type SearchableProgram = Pick<ProgramData, 'name' | 'summary' | 'language'> & { slug: string };

export interface SearchEntry {
	title: string;
	/** Where the entry is found, such as "IPv4 field". */
	context: string;
	description: string;
	href: string;
	/** Exact names, matched before anything else. */
	names: string[];
}

export function buildSearchIndex(
	protocols: readonly Searchable[],
	programs: readonly SearchableProgram[] = []
): SearchEntry[] {
	return [
		// Pages come first, so that a protocol name leads to its page and not to a code of the same name.
		...protocols.map(({ slug, name, fullName, summary }) => ({
			title: name,
			context: fullName,
			description: summary,
			href: protocolPath(slug),
			names: [name, fullName]
		})),
		...programs.map(({ slug, name, summary, language }) => ({
			title: name,
			context: `Program in ${language}`,
			description: summary,
			href: programPath(slug),
			names: [name]
		})),
		...protocols.flatMap(({ slug, name, header, codeSection }) => [
			...header.map((field) => ({
				title: field.name,
				context: `${name} field`,
				description: field.summary,
				href: `${protocolPath(slug)}#${fieldAnchor(field.id)}`,
				names: field.short ? [field.name, field.short] : [field.name]
			})),
			...codeSection.tables.flatMap(({ codes, valueLabel }) =>
				codes.map((code) => ({
					title: code.name,
					context: `${name}, ${valueLabel.toLowerCase()} ${code.value}`,
					description: code.meaning,
					href: `${protocolPath(slug)}#${codeAnchor(code.name)}`,
					names: [code.name, code.value]
				}))
			)
		])
	];
}

function score(entry: SearchEntry, query: string, terms: string[]): number {
	const names = entry.names.map((name) => name.toLowerCase());
	if (names.includes(query)) return 3;
	if (names.some((name) => name.startsWith(query))) return 2;
	const text = [...names, entry.context, entry.description].join(' ').toLowerCase();
	return terms.every((term) => text.includes(term)) ? 1 : 0;
}

/** Entries that contain every word of the query, with exact and leading name matches first. */
export function search(entries: readonly SearchEntry[], input: string): SearchEntry[] {
	const query = input.trim().toLowerCase();
	if (!query) return [];
	const terms = query.split(/\s+/);
	return entries
		.map((entry) => ({ entry, rank: score(entry, query, terms) }))
		.filter(({ rank }) => rank > 0)
		.sort((a, b) => b.rank - a.rank)
		.map(({ entry }) => entry);
}
