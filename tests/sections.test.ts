import { expect, test } from 'vitest';
import { sectionsOf } from '../src/lib/content/sections';

test('puts the topics of the protocol between the fixed sections, in the order given', () => {
	const sections = sectionsOf({
		headerTitle: 'Header',
		codeSection: { title: 'Flags' },
		outline: [{ id: 'opening', title: 'Opening a connection' }, 'header', 'codes']
	});

	expect(sections).toEqual([
		{ id: 'origin', title: 'Origin' },
		{ id: 'concept', title: 'Concept' },
		{ id: 'opening', title: 'Opening a connection' },
		{ id: 'header', title: 'Header' },
		{ id: 'codes', title: 'Flags' },
		{ id: 'references', title: 'References' }
	]);
});
