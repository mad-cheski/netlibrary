import { describe, expect, test } from 'vitest';
import { nextStep, stepDuration, stepState } from '../src/lib/components/step-player';

describe('nextStep', () => {
	test('starts with the first step when the whole diagram is shown', () => {
		expect(nextStep(undefined, 3)).toBe(0);
	});

	test('goes on to the following step', () => {
		expect(nextStep(0, 3)).toBe(1);
	});

	test('shows the whole diagram again after the last step', () => {
		expect(nextStep(2, 3)).toBeUndefined();
	});
});

describe('stepDuration', () => {
	test('gives more time to a longer text', () => {
		expect(stepDuration('a'.repeat(200))).toBeGreaterThan(stepDuration('a'.repeat(100)));
	});

	test('leaves time to see the packet arrive when the text is short', () => {
		expect(stepDuration('SYN')).toBeGreaterThanOrEqual(2000);
	});

	test('does not count the address of a link, which nobody reads', () => {
		expect(stepDuration(`${'a'.repeat(100)} [port](#${'x'.repeat(80)})`)).toBe(stepDuration(`${'a'.repeat(100)} port`));
	});
});

describe('stepState', () => {
	test('marks nothing while the whole diagram is shown', () => {
		expect(stepState(undefined, 1)).toBeUndefined();
	});

	test('tells the current step from the ones that come later', () => {
		expect([0, 1, 2].map((step) => stepState(1, step))).toEqual([undefined, 'now', 'ahead']);
	});
});
