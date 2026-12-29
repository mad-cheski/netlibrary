import { plainText } from '#lib/content/linked-text.ts';

/** Time for the packet to cross and for the reader to notice the new step. */
const MIN_DURATION_MS = 2200;
/** About 200 words a minute, with room for terms the reader does not know. */
const MS_PER_CHARACTER = 55;

/** The step to show next, or undefined to show the whole diagram. */
export function nextStep(current: number | undefined, count: number): number | undefined {
	const next = current === undefined ? 0 : current + 1;
	return next < count ? next : undefined;
}

/** How long a step stays before the next one, so that there is time to read it. */
export function stepDuration(text: string): number {
	return Math.max(MIN_DURATION_MS, plainText(text).length * MS_PER_CHARACTER);
}

/** Where a step stands while the diagram plays. */
export function stepState(current: number | undefined, step: number): 'now' | 'ahead' | undefined {
	if (current === undefined || step < current) return undefined;
	return step === current ? 'now' : 'ahead';
}
