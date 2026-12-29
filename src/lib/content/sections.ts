import type { Protocol } from './types';

export interface SectionLink {
	id: string;
	title: string;
}

/** The sections of a protocol page, in the order they appear. */
export function sectionsOf(protocol: Protocol): SectionLink[] {
	return [
		{ id: 'origin', title: 'Origin' },
		{ id: 'concept', title: 'Concept' },
		{ id: 'diagrams', title: 'How it works' },
		{ id: 'header', title: protocol.headerTitle },
		{ id: 'codes', title: protocol.codeSection.title },
		{ id: 'technical', title: 'Technical details' },
		...(protocol.c ? [{ id: 'c', title: 'In C' }] : []),
		{ id: 'references', title: 'References' }
	];
}
