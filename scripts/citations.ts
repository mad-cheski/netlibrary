import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Citation, Rfc } from '../src/lib/content/types.ts';
import { TRANSLATED } from './translations.ts';

export interface FoundCitation extends Citation {
	file: string;
}

const CONTENT_FILE = /\.(md|ts)$/;
const COMPONENT = /<Cite rfc=\{(\d+)\}(?: section="([^"]+)")?(?: page=\{(\d+)\})?\s*\/>/g;
const OBJECT = /\{ rfc: (\d+)(?:, section: '([^']+)')?(?:, page: (\d+))? \}/g;

/** Finds every citation in a file, written either as a <Cite> tag or as an object. */
export function extractCitations(source: string): Citation[] {
	return [COMPONENT, OBJECT].flatMap((pattern) =>
		[...source.matchAll(pattern)].map(([, rfc, section, page]) => ({
			rfc: Number(rfc),
			...(section && { section }),
			...(page && { page: Number(page) })
		}))
	);
}

/** The RFCs in the reference list of a data.ts file, which the text does not have to cite. */
export const extractReferences = (source: string): number[] =>
	[...source.matchAll(/\{ rfc: (\d+), role:/g)].map(([, rfc]) => Number(rfc));

/** Number of places that look like a citation, to catch any the patterns above would miss. */
export function countCitationMarkers(source: string): number {
	return (source.match(/<Cite\s|\{ rfc: \d+(?!\d|, role)/g) ?? []).length;
}

/** Compares what the site says about an RFC with the RFC Editor's list of newer documents. */
export function replacementProblem(
	{ number, replacedBy }: Pick<Rfc, 'number' | 'replacedBy'>,
	obsoletedBy: readonly number[]
): string | undefined {
	if (replacedBy === undefined && obsoletedBy.length > 0) {
		return `RFC ${number} was replaced by RFC ${obsoletedBy.join(' and ')}. Update what cites it, or set replacedBy`;
	}
	if (replacedBy !== undefined && !obsoletedBy.includes(replacedBy)) {
		return `RFC ${number} was not replaced by RFC ${replacedBy}`;
	}
	return undefined;
}

/** The English files. Translations have the same citations, which tests/translations.test.ts checks. */
export function readContent(directory: string): { file: string; source: string }[] {
	return readdirSync(directory, { recursive: true, encoding: 'utf8' })
		.filter((file) => CONTENT_FILE.test(file) && !TRANSLATED.test(file))
		.map((file) => ({ file, source: readFileSync(join(directory, file), 'utf8') }));
}
