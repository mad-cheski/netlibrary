export interface SectionPosition {
	id: string;
	/** Distance in pixels from the top of the screen to the top of the section. */
	top: number;
}

export interface ScrollState {
	/** Height of the screen in pixels. */
	viewport: number;
	/** Pixels left to scroll before the end of the page. */
	remaining: number;
}

/** A section counts as being read once it reaches this far down the screen. */
const READING_LINE = 0.3;
/** Keeps the line inside short sections on tall screens. */
const READING_LINE_MAX_PX = 240;
/** Browsers can stop a fraction of a pixel before the end of the page. */
const END_TOLERANCE_PX = 2;

/** The id of the section being read, or undefined above the first one. Takes sections in page order. */
export function readingSection(
	sections: readonly SectionPosition[],
	{ viewport, remaining }: ScrollState
): string | undefined {
	// The last sections may be too short to ever reach the line, so at the end the whole screen counts.
	if (remaining <= END_TOLERANCE_PX) return sections.findLast(({ top }) => top <= viewport)?.id;

	const line = Math.min(viewport * READING_LINE, READING_LINE_MAX_PX);
	const reached = sections.filter(({ top }) => top <= line);
	// After a short section, the next heading can be above the line too. The first one on screen is still being read.
	return (reached.find(({ top }) => top >= 0) ?? reached.at(-1))?.id;
}
