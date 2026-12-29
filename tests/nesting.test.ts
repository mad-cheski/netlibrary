import { expect, test } from 'vitest';
import { payloadSizes } from '../src/lib/packet/nesting';

test('each payload holds everything inside it', () => {
	const ping = [{ header: 14, trailer: 4 }, { header: 20 }, { header: 8 }];

	expect(payloadSizes(ping, 56)).toEqual([84, 64, 56]);
});

test('a trailer inside another envelope belongs to its payload', () => {
	const https = [{ header: 14, trailer: 4 }, { header: 20 }, { header: 20 }, { header: 5, trailer: 17 }];

	expect(payloadSizes(https, 50)).toEqual([112, 92, 72, 50]);
});

test('a trailer counts only for the rows around it', () => {
	expect(payloadSizes([{ header: 20 }, { header: 14, trailer: 4 }], 100)).toEqual([118, 100]);
});
