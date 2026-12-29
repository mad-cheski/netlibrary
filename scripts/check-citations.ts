/** Checks online that every cited RFC section or page and every section of Beej's guide exists, and that no RFC was replaced without us noticing. */
import { fileURLToPath } from 'node:url';
import { extractCitations, extractReferences, readContent, replacementProblem, type FoundCitation } from './citations.ts';
import { BEEJ_SECTIONS, BEEJ_URL } from '../src/lib/content/beej.ts';
import { citationAnchor, citationUrl, getRfc } from '../src/lib/content/rfcs.ts';

const DIRECTORIES = ['content', 'programs'].map((name) => fileURLToPath(new URL(`../src/lib/${name}`, import.meta.url)));
const TIMEOUT_MS = 30_000;

const content = DIRECTORIES.flatMap(readContent);
const citations: FoundCitation[] = content.flatMap(({ file, source }) =>
	extractCitations(source).map((citation) => ({ ...citation, file }))
);

async function fetchAnchors(rfc: number): Promise<Set<string>> {
	const response = await fetch(citationUrl({ rfc }), { signal: AbortSignal.timeout(TIMEOUT_MS) });
	if (!response.ok) throw new Error(`RFC ${rfc}: the RFC Editor answered ${response.status}`);
	const html = await response.text();
	return new Set([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => id));
}

async function fetchObsoletedBy(rfc: number): Promise<number[]> {
	const response = await fetch(`https://www.rfc-editor.org/rfc/rfc${rfc}.json`, {
		signal: AbortSignal.timeout(TIMEOUT_MS)
	});
	if (!response.ok) throw new Error(`RFC ${rfc}: the RFC Editor answered ${response.status}`);
	const { obsoleted_by: obsoletedBy }: { obsoleted_by?: unknown } = await response.json();
	if (!Array.isArray(obsoletedBy)) throw new Error(`RFC ${rfc}: the RFC Editor sent an unexpected answer`);
	return obsoletedBy.map((name) => Number(String(name).replace(/\D/g, '')));
}

const references = content.flatMap(({ source }) => extractReferences(source));
const numbers = [...new Set([...citations.map(({ rfc }) => rfc), ...references])];
const anchors = new Map(
	await Promise.all(numbers.map(async (rfc) => [rfc, await fetchAnchors(rfc)] as const))
);

const broken = citations.filter((citation) => {
	const anchor = citationAnchor(citation);
	return anchor !== '' && !anchors.get(citation.rfc)?.has(anchor);
});

for (const citation of broken) {
	console.error(`${citation.file}: ${citationUrl(citation)} does not exist`);
}

/** Checks that each section still exists under the number that the site shows. */
async function findBrokenGuideLinks(): Promise<string[]> {
	const response = await fetch(BEEJ_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
	if (!response.ok) throw new Error(`Beej's guide answered ${response.status}`);
	const html = await response.text();
	const numbers = new Map(
		[...html.matchAll(/<h\d[^>]*data-number="([^"]+)"[^>]*id="([^"]+)"/g)].map(([, number, id]) => [id, number])
	);
	return Object.entries(BEEJ_SECTIONS)
		.filter(([id, title]) => numbers.get(id) !== title.split(' ')[0])
		.map(([id, title]) => `Beej's guide: #${id} should be section "${title}", but it is ${numbers.get(id) ?? 'missing'}`);
}

const brokenGuideLinks = await findBrokenGuideLinks();
brokenGuideLinks.forEach((problem) => console.error(problem));

const outdated = (
	await Promise.all(numbers.map(async (rfc) => replacementProblem(getRfc(rfc), await fetchObsoletedBy(rfc))))
).filter((problem) => problem !== undefined);
outdated.forEach((problem) => console.error(problem));

console.log(`${citations.length} citations to ${numbers.length} RFCs, ${broken.length} broken, ${outdated.length} outdated`);
console.log(`${Object.keys(BEEJ_SECTIONS).length} sections of Beej's guide, ${brokenGuideLinks.length} broken`);
process.exitCode = broken.length + outdated.length + brokenGuideLinks.length > 0 ? 1 : 0;
