import { describe, expect, test } from 'vitest';
import { plainText, splitLinks } from '../src/lib/content/linked-text';

describe('linked text', () => {
	test('separates links from the text around them', () => {
		expect(splitLinks('[Type 3](#code-a), [code 4](#code-b).')).toEqual([
			{ text: 'Type 3', href: '#code-a' },
			{ text: ', ' },
			{ text: 'code 4', href: '#code-b' },
			{ text: '.' }
		]);
	});

	test('leaves text without links as it is', () => {
		expect(splitLinks('Type 8 (echo) [draft]')).toEqual([{ text: 'Type 8 (echo) [draft]' }]);
		expect(splitLinks('')).toEqual([]);
	});

	test('removes the links for labels that allow only text', () => {
		expect(plainText('See [Type 8](#code-a) here')).toBe('See Type 8 here');
	});
});
