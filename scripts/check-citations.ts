/** Checks online that every cited RFC section or page exists, and that no RFC was replaced without us noticing. */
import { fileURLToPath } from 'node:url';
import { extractCitations, readContent, replacementProblem, type FoundCitation } from './citations.ts';
import { citationAnchor, citationUrl, getRfc } from '../src/lib/content/rfcs.ts';

const CONTENT_DIRECTORY = fileURLToPath(new URL('../src/lib/content', import.meta.url));
const TIMEOUT_MS = 30_000;

const citations: FoundCitation[] = readContent(CONTENT_DIRECTORY).flatMap(({ file, source }) =>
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

const numbers = [...new Set(citations.map(({ rfc }) => rfc))];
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

const outdated = (
	await Promise.all(numbers.map(async (rfc) => replacementProblem(getRfc(rfc), await fetchObsoletedBy(rfc))))
).filter((problem) => problem !== undefined);
outdated.forEach((problem) => console.error(problem));

console.log(`${citations.length} citations to ${numbers.length} RFCs, ${broken.length} broken, ${outdated.length} outdated`);
process.exitCode = broken.length + outdated.length > 0 ? 1 : 0;
