import { describe, expect, test } from 'vitest';
import { readingSection } from '../src/lib/components/reading-section';

const VIEWPORT = 1000;
const MIDDLE = { viewport: VIEWPORT, remaining: 5000 };

describe('readingSection', () => {
	test('returns nothing while the page header is still being read', () => {
		expect(readingSection([{ id: 'origin', top: 700 }], MIDDLE)).toBeUndefined();
	});

	test('returns the section a link just jumped to', () => {
		const sections = [
			{ id: 'origin', top: -900 },
			{ id: 'concept', top: 24 },
			{ id: 'diagrams', top: 800 }
		];
		expect(readingSection(sections, MIDDLE)).toBe('concept');
	});

	test('does not skip a short section on a tall screen', () => {
		const sections = [
			{ id: 'origin', top: 24 },
			{ id: 'concept', top: 330 }
		];
		expect(readingSection(sections, { viewport: 1600, remaining: 5000 })).toBe('origin');
	});

	test('keeps the section a link jumped to when the next one also starts near the top', () => {
		const sections = [
			{ id: 'options', top: -469 },
			{ id: 'security', top: 24 },
			{ id: 'codes', top: 234 }
		];
		expect(readingSection(sections, MIDDLE)).toBe('security');
	});

	test('keeps a long section while its heading is far above the screen', () => {
		const sections = [
			{ id: 'origin', top: -4000 },
			{ id: 'concept', top: 600 }
		];
		expect(readingSection(sections, MIDDLE)).toBe('origin');
	});

	test('returns the last section at the end of the page, even if it is too short to reach the top', () => {
		const sections = [
			{ id: 'technical', top: -500 },
			{ id: 'references', top: 650 }
		];
		expect(readingSection(sections, { viewport: VIEWPORT, remaining: 0.5 })).toBe('references');
	});

	test('returns nothing when the page has no sections', () => {
		expect(readingSection([], MIDDLE)).toBeUndefined();
	});
});
