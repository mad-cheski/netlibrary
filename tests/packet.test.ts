import { crc32 as zlibCrc32 } from 'node:zlib';
import { describe, expect, test } from 'vitest';
import type { HeaderField } from '../src/lib/content/types';
import { crc32, internetChecksum, packBits } from '../src/lib/packet/encode';
import { fragmentDatagram } from '../src/lib/packet/fragment';
import { fieldOffsets, layoutFields } from '../src/lib/packet/layout';
import { pingFrame, pingIcmp, pingIpv4Header, pingValues } from '../src/lib/packet/ping';

const field = (id: string, bits: number | null): HeaderField => ({
	id,
	name: id,
	bits,
	summary: '',
	detail: '',
	cites: []
});

describe('layoutFields', () => {
	test('places fields side by side until the row is full', () => {
		const segments = layoutFields([field('a', 16), field('b', 16), field('c', 32)]);

		expect(segments.map(({ row, start, bits }) => [row, start, bits])).toEqual([
			[0, 0, 16],
			[0, 16, 16],
			[1, 0, 32]
		]);
	});

	test('splits a field that crosses a row boundary', () => {
		const segments = layoutFields([field('mac', 48), field('type', 16)]);

		expect(segments.map(({ field: { id }, row, start, bits, isFirst }) => [id, row, start, bits, isFirst])).toEqual([
			['mac', 0, 0, 32, true],
			['mac', 1, 0, 16, false],
			['type', 1, 16, 16, true]
		]);
	});

	test('shortens a very long field to two rows, and the second one stands for the rest', () => {
		const segments = layoutFields([field('address', 128), field('file', 1024), field('next', 32)]);

		expect(segments.map(({ field: { id }, row, stands }) => [id, row, stands])).toEqual([
			['address', 0, undefined],
			['address', 1, undefined],
			['address', 2, undefined],
			['address', 3, undefined],
			['file', 4, undefined],
			['file', 5, 31],
			['next', 6, undefined]
		]);
	});

	test('gives a variable-length field its own full row', () => {
		const segments = layoutFields([field('type', 16), field('data', null), field('fcs', 32)]);

		expect(segments.map(({ row, start, bits }) => [row, start, bits])).toEqual([
			[0, 0, 16],
			[1, 0, 32],
			[2, 0, 32]
		]);
	});
});

test('fieldOffsets stops counting after a variable-length field', () => {
	expect(fieldOffsets([field('a', 8), field('b', null), field('c', 32)])).toEqual([0, 8, null]);
});

describe('encoding', () => {
	test('packs values across byte boundaries, most significant bit first', () => {
		expect([...packBits([[4, 4], [5, 4], [0b010, 3], [185, 13]])]).toEqual([0x45, 0x40, 0xb9]);
	});

	test('rejects fields that do not fill whole bytes', () => {
		expect(() => packBits([[1, 3]])).toThrow('not a whole number of bytes');
	});

	test('pads an odd number of bytes with zero for the checksum', () => {
		expect(internetChecksum(Uint8Array.of(0x01))).toBe(internetChecksum(Uint8Array.of(0x01, 0x00)));
	});

	test('crc32 matches zlib', () => {
		expect(crc32(pingFrame)).toBe(zlibCrc32(pingFrame));
	});
});

describe('ping example', () => {
	test('both checksums verify the way a receiver would check them', () => {
		expect(internetChecksum(pingIpv4Header)).toBe(0);
		expect(internetChecksum(pingIcmp)).toBe(0);
	});

	test('total length matches the bytes sent', () => {
		expect(pingValues.ipv4['total-length']).toBe(String(pingIpv4Header.length + pingIcmp.length));
	});
});

describe('fragmentDatagram', () => {
	test('splits a 4000-byte datagram for an MTU of 1500', () => {
		expect(fragmentDatagram(4000, 1500)).toEqual([
			{ offsetBytes: 0, offsetUnits: 0, dataBytes: 1480, moreFragments: true },
			{ offsetBytes: 1480, offsetUnits: 185, dataBytes: 1480, moreFragments: true },
			{ offsetBytes: 2960, offsetUnits: 370, dataBytes: 1020, moreFragments: false }
		]);
	});

	test('leaves a datagram that fits in one piece', () => {
		expect(fragmentDatagram(1499, 1500)).toEqual([
			{ offsetBytes: 0, offsetUnits: 0, dataBytes: 1479, moreFragments: false }
		]);
	});

	test('rejects an MTU with no room for data', () => {
		expect(() => fragmentDatagram(4000, 24)).toThrow('leaves no room');
	});
});
