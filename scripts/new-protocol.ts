/** Creates the files for a new protocol page, as a draft. */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAYERS } from '../src/lib/content/layers.ts';

const CONTENT_DIRECTORY = fileURLToPath(new URL('../src/lib/content', import.meta.url));
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const LAYER_IDS: string[] = LAYERS.map(({ id }) => id);

function fail(message: string): never {
	console.error(`${message}\n\nUsage: npm run new -- <slug> <name> <${LAYER_IDS.join('|')}>`);
	console.error('Example: npm run new -- igmp IGMP internet');
	process.exit(1);
}

function dataFile(name: string, layer: string): string {
	return `import type { ProtocolData } from '../types';

const data: ProtocolData = {
	// Remove this line to publish the page. The tests then check its citations.
	draft: true,
	name: ${JSON.stringify(name)},
	fullName: 'Full name of the protocol',
	layer: '${layer}',
	// true if it supports another protocol of the same layer, as ARP does for Ethernet
	companion: false,
	summary: 'One sentence that says what the protocol does for its users.',
	facts: [{ label: 'Header size', value: '0 bytes' }],
	// The sections between "Concept" and "References". Each topic needs a Markdown file named after its id.
	outline: [{ id: 'packet', title: 'Inside the packet' }, 'header', 'codes'],
	headerTitle: 'Header',
	headerIntro: 'Each row is 32 bits. Pick a field to read what it does.',
	header: [
		{
			id: 'example',
			name: 'Example field',
			bits: 32,
			summary: 'What the field is, in one sentence.',
			detail: 'How it behaves, with an example value.',
			// Add the source, as in { rfc: 791, section: '3.1' }
			cites: []
		}
	],
	codeSection: { title: 'Flags', tables: [] },
	references: []
};

export default data;
`;
}

const PROSE: Record<string, string> = {
	'origin.md': 'Who created the protocol, when, and which problem it solved.',
	'concept.md': 'The idea in plain language, for someone who has never seen it.',
	'packet.md': 'What carries the protocol, in a NestingDiagram. See ../ipv4/packet.md. Add one topic per behavior after it.'
};

const [slug, name, layer] = process.argv.slice(2);
if (!slug || !name || !layer) fail('Three values are needed.');
if (!SLUG.test(slug)) fail(`"${slug}" is not a valid slug. Use lowercase letters, digits and hyphens.`);
if (!LAYER_IDS.includes(layer)) fail(`"${layer}" is not a known layer.`);

const directory = join(CONTENT_DIRECTORY, slug);
if (existsSync(directory)) fail(`src/lib/content/${slug} already exists.`);

mkdirSync(directory);
writeFileSync(join(directory, 'data.ts'), dataFile(name, layer));
for (const [file, guidance] of Object.entries(PROSE)) {
	writeFileSync(
		join(directory, file),
		`<script>\n\timport Cite from '#lib/components/Cite.svelte';\n</script>\n\n${guidance}\n`
	);
}

console.log(`Created src/lib/content/${slug}. Run "npm run dev" and open /protocols/${slug}`);
