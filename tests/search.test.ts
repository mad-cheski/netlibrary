import { describe, expect, test } from 'vitest';
import { buildSearchIndex, search } from '../src/lib/content/search';

const cites = [{ rfc: 791 }];
const index = buildSearchIndex([
	{
		slug: 'ipv4',
		name: 'IPv4',
		fullName: 'Internet Protocol, version 4',
		summary: 'Moves packets between networks.',
		header: [
			{ id: 'df', name: 'Don’t fragment', short: 'DF', bits: 1, summary: 'Forbids splitting.', detail: '', cites },
			{ id: 'ttl', name: 'Time to live', short: 'TTL', bits: 8, summary: 'Hops left.', detail: '', cites }
		],
		codeSection: {
			title: 'Flags',
			tables: [
				{
					title: '',
					intro: '',
					valueLabel: 'Bit',
					codes: [
						{ value: '0x4000', name: 'DF, don’t fragment', meaning: 'Routers must not split.', cites },
						{ value: '6', name: 'TCP', meaning: 'The payload is a TCP segment.', cites }
					]
				}
			]
		}
	},
	{
		slug: 'tcp',
		name: 'TCP',
		fullName: 'Transmission Control Protocol',
		summary: 'Reliable connections.',
		header: [],
		codeSection: { title: 'Flags', tables: [] }
	}
]);
const titles = (query: string) => search(index, query).map(({ title }) => title);

describe('search', () => {
	test('finds a program after the protocol of the same name', () => {
		const program = { slug: 'tcp-client', name: 'TCP client', summary: 'Opens a connection.', language: 'C' as const };
		const entries = buildSearchIndex([{ slug: 'tcp', name: 'TCP', fullName: '', summary: '', header: [], codeSection: { title: '', tables: [] } }], [program]);

		expect(search(entries, 'tcp').map(({ href }) => href)).toEqual(['/protocols/tcp', '/programs/tcp-client']);
		expect(search(entries, 'program in c').map(({ title }) => title)).toEqual(['TCP client']);
	});

	test('finds a field by its abbreviation, in any case', () => {
		expect(search(index, 'ttl')[0].href).toBe('/protocols/ipv4#field-ttl');
	});

	test('finds a code by its value and links to its row', () => {
		expect(search(index, '0x4000')[0].href).toBe('/protocols/ipv4#code-df-don-t-fragment');
	});

	test('puts exact names before partial ones', () => {
		expect(titles('DF')).toEqual(['Don’t fragment', 'DF, don’t fragment']);
	});

	test('puts the page of a protocol before a code of the same name', () => {
		expect(search(index, 'tcp').map(({ href }) => href)).toEqual(['/protocols/tcp', '/protocols/ipv4#code-tcp']);
	});

	test('needs every word, in any order', () => {
		expect(titles('live time')).toEqual(['Time to live']);
		expect(titles('live banana')).toEqual([]);
	});

	test('returns nothing for an empty query', () => {
		expect(search(index, '   ')).toEqual([]);
	});
});

describe('search on a translated page', () => {
	const portuguese = buildSearchIndex(
		[
			{
				slug: 'tcp',
				name: 'TCP',
				fullName: 'Transmission Control Protocol',
				summary: 'Conexões confiáveis.',
				header: [
					{ id: 'offset', name: 'Tamanho do cabeçalho', aliases: ['Header length'], bits: 4, summary: '', detail: '', cites }
				],
				codeSection: {
					title: 'Flags',
					tables: [
						{
							title: '',
							intro: '',
							valueLabel: 'Valor',
							codes: [
								{ value: '0x02', name: 'Só SYN', aliases: ['SYN alone'], anchor: 'code-syn-alone', meaning: '', cites }
							]
						}
					]
				}
			}
		],
		[],
		'pt-br'
	);
	const linksTo = (query: string) => search(portuguese, query).map(({ href }) => href);

	test('leads to pages in the same language, at the anchors of the English page', () => {
		expect(linksTo('só syn')).toEqual(['/pt-br/protocols/tcp#code-syn-alone']);
	});

	test('finds text typed without its accents', () => {
		expect(linksTo('cabecalho')).toEqual(['/pt-br/protocols/tcp#field-offset']);
	});

	test('finds the English names', () => {
		expect(linksTo('header length')).toEqual(['/pt-br/protocols/tcp#field-offset']);
		expect(linksTo('syn alone')).toEqual(['/pt-br/protocols/tcp#code-syn-alone']);
	});

	test('says in the same language where the entry is', () => {
		expect(search(portuguese, 'cabeçalho')[0].context).toBe('Campo do TCP');
	});
});
