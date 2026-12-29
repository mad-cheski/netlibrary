import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { countCitationMarkers, extractCitations, readContent, replacementProblem } from '../scripts/citations';
import { citationLabel, citationUrl, getRfc } from '../src/lib/content/rfcs';
import { codeAnchor } from '../src/lib/content/links';
import { PROSE_SECTIONS, type ProtocolData } from '../src/lib/content/types';
import { pingValues } from '../src/lib/packet/ping';

const CONTENT = fileURLToPath(new URL('../src/lib/content', import.meta.url));
const dataFiles = import.meta.glob<ProtocolData>('../src/lib/content/*/data.ts', {
	eager: true,
	import: 'default'
});
const protocols = Object.entries(dataFiles)
	.map(([path, data]) => ({ ...data, slug: path.split('/').at(-2) ?? '' }))
	.filter(({ draft }) => !draft);
const headerOf = (slug: string) => protocols.find((protocol) => protocol.slug === slug)?.header ?? [];

const unique = (values: number[]) => [...new Set(values)].sort((a, b) => a - b);
const headerBits = (header: { bits: number | null }[]) =>
	header.reduce((total, { bits }) => total + (bits ?? 0), 0);

describe.each(protocols)('$name', (protocol) => {
	const files = readContent(`${CONTENT}/${protocol.slug}`);

	test('cites an RFC in every prose section', () => {
		for (const section of PROSE_SECTIONS) {
			const source = files.find(({ file }) => file === `${section}.md`)?.source ?? '';
			expect(extractCitations(source).length, section).toBeGreaterThan(0);
		}
	});

	test('cites an RFC for every field and code', () => {
		const items = [...protocol.header, ...protocol.codeSection.tables.flatMap(({ codes }) => codes)];
		for (const { name, cites } of items) {
			expect(cites.length, name).toBeGreaterThan(0);
		}
	});

	test('writes every citation in a form the citation checker can read', () => {
		for (const { file, source } of files) {
			expect(extractCitations(source).length, file).toBe(countCitationMarkers(source));
		}
	});

	test('lists exactly the RFCs it cites as references', () => {
		const cited = files.flatMap(({ source }) => extractCitations(source)).map(({ rfc }) => rfc);

		expect(unique(protocol.references.map(({ rfc }) => rfc))).toEqual(unique(cited));
		cited.forEach(getRfc);
	});

	test('gives every field and code its own link target', () => {
		const fields = protocol.header.map(({ id }) => id);
		const codes = protocol.codeSection.tables.flatMap((table) => table.codes.map(({ name }) => codeAnchor(name)));
		expect(new Set(fields).size).toBe(fields.length);
		expect(new Set(codes).size).toBe(codes.length);
	});

	// The browser refuses to show a page whose lists have repeated keys, and the build does not notice.
	test('repeats no fact label or table title', () => {
		const facts = protocol.facts.map(({ label }) => label);
		const tables = protocol.codeSection.tables.map(({ title }) => title);
		expect(new Set(facts).size).toBe(facts.length);
		expect(new Set(tables).size).toBe(tables.length);
	});

	test('takes every C block from a file, so the examples stay tested', () => {
		for (const { file, source } of files) {
			const inline = [...source.matchAll(/^```c\b(?!.*src=).*$/gm)].map(([fence]) => fence);
			expect(inline, file).toEqual([]);
		}
	});
});

test('header sizes match the specifications', () => {
	expect(headerBits(headerOf('arp'))).toBe(28 * 8);
	expect(headerBits(headerOf('ipv4'))).toBe(20 * 8);
	expect(headerBits(headerOf('ipv6'))).toBe(40 * 8);
	expect(headerBits(headerOf('icmp'))).toBe(8 * 8);
	expect(headerBits(headerOf('icmpv6'))).toBe(24 * 8);
	expect(headerBits(headerOf('udp'))).toBe(8 * 8);
	expect(headerBits(headerOf('tcp'))).toBe(20 * 8);
	expect(headerBits(headerOf('dns'))).toBe(12 * 8);
	expect(headerBits(headerOf('dhcp'))).toBe(240 * 8);
	expect(headerBits(headerOf('tls'))).toBe(5 * 8);
	expect(headerBits(headerOf('http'))).toBe(9 * 8);
	expect(headerBits(headerOf('ethernet'))).toBe((14 + 4) * 8);
});

test('every example value belongs to a real field', () => {
	for (const [slug, values] of Object.entries(pingValues)) {
		const ids = headerOf(slug).map(({ id }) => id);
		expect(ids).toEqual(expect.arrayContaining(Object.keys(values)));
	}
});

describe('citations', () => {
	test('link to the section', () => {
		expect(citationUrl({ rfc: 791, section: '3.1' })).toBe(
			'https://www.rfc-editor.org/rfc/rfc791.html#section-3.1'
		);
	});
	test('reports an RFC that was replaced, unless the site says so', () => {
		expect(replacementProblem({ number: 3810 }, [9777])).toContain('replaced by RFC 9777');
		expect(replacementProblem({ number: 793, replacedBy: 9293 }, [9293])).toBeUndefined();
		expect(replacementProblem({ number: 793, replacedBy: 791 }, [9293])).toContain('not replaced by RFC 791');
		expect(replacementProblem({ number: 791 }, [])).toBeUndefined();
	});

	test('links to an appendix', () => {
		expect(citationUrl({ rfc: 4890, section: 'A.2' })).toBe('https://www.rfc-editor.org/rfc/rfc4890.html#appendix-A.2');
	});


	test('link to the page but show the section when both are given', () => {
		const citation = { rfc: 1122, section: '3.2.2', page: 38 };
		expect(citationUrl(citation)).toBe('https://www.rfc-editor.org/rfc/rfc1122.html#page-38');
		expect(citationLabel(citation)).toBe('RFC 1122 §3.2.2');
	});

	test('link to the document for page 1, which has no anchor', () => {
		expect(citationUrl({ rfc: 894, page: 1 })).toBe('https://www.rfc-editor.org/rfc/rfc894.html');
	});

	test('fail loudly for an RFC missing from the registry', () => {
		expect(() => getRfc(99999)).toThrow('missing from');
	});
});
