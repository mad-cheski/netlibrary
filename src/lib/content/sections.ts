import type { OutlineItem, ProgramData, ProtocolData } from './types';

export interface SectionLink {
	id: string;
	title: string;
}

type Outlined = Pick<ProtocolData, 'outline' | 'headerTitle'> & { codeSection: { title: string } };

/** The sections of a protocol page, in the order they appear. */
export function sectionsOf(data: Outlined): SectionLink[] {
	const toSection = (item: OutlineItem): SectionLink => {
		if (item === 'header') return { id: 'header', title: data.headerTitle };
		if (item === 'codes') return { id: 'codes', title: data.codeSection.title };
		return item;
	};
	return [
		{ id: 'origin', title: 'Origin' },
		{ id: 'concept', title: 'Concept' },
		...data.outline.map(toSection),
		{ id: 'references', title: 'References' }
	];
}

/** The sections of a program page, in the order they appear. */
export const programSectionsOf = ({ outline }: Pick<ProgramData, 'outline'>): SectionLink[] => [
	...outline,
	{ id: 'more', title: 'Learn more' }
];
