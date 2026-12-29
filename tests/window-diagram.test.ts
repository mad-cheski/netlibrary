import { render } from 'svelte/server';
import { expect, test } from 'vitest';
import WindowDiagram from '../src/lib/components/WindowDiagram.svelte';

test('has the text of every step on the page before anyone presses play', () => {
	const steps = [
		{ event: 'First event', note: 'First note', confirmed: 100, sent: 200, limit: 300 },
		{ event: 'Second event', note: 'Second note', confirmed: 200, sent: 300, limit: 400 }
	];

	const { body } = render(WindowDiagram, {
		props: { firstByte: 1, segmentBytes: 100, segments: 4, steps, caption: 'A window', cites: [] }
	});

	for (const { event, note } of steps) {
		expect(body).toContain(event);
		expect(body).toContain(note);
	}
});
