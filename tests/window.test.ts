import { describe, expect, test } from 'vitest';
import { segmentState } from '../src/lib/packet/window';

const window = { confirmed: 1100, sent: 3100, limit: 5100 };

describe('segmentState', () => {
	test('is confirmed up to the last acknowledged byte', () => {
		expect(segmentState(1100, window)).toBe('confirmed');
	});

	test('is sent until the acknowledgment arrives', () => {
		expect(segmentState(2100, window)).toBe('sent');
		expect(segmentState(3100, window)).toBe('sent');
	});

	test('may be sent while it fits in the window', () => {
		expect(segmentState(5100, window)).toBe('allowed');
	});

	test('waits outside the window', () => {
		expect(segmentState(6100, window)).toBe('waiting');
	});
});
