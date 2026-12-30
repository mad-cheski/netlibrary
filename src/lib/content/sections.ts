import { DEFAULT_LOCALE, type Locale } from '#lib/i18n/locales.ts';
import { translateUi } from '#lib/i18n/ui.ts';
import type { OutlineItem, ProgramData, ProtocolData } from './types';

export interface SectionLink {
	id: string;
	title: string;
}

type Outlined = Pick<ProtocolData, 'outline' | 'headerTitle'> & { codeSection: { title: string } };

/** The sections of a protocol page, in the order they appear. */
export function sectionsOf(data: Outlined, locale: Locale = DEFAULT_LOCALE): SectionLink[] {
	const toSection = (item: OutlineItem): SectionLink => {
		if (item === 'header') return { id: 'header', title: data.headerTitle };
		if (item === 'codes') return { id: 'codes', title: data.codeSection.title };
		return item;
	};
	return [
		{ id: 'origin', title: translateUi(locale, 'Origin') },
		{ id: 'concept', title: translateUi(locale, 'Concept') },
		...data.outline.map(toSection),
		{ id: 'references', title: translateUi(locale, 'References') }
	];
}

/** The sections of a program page, in the order they appear. */
export const programSectionsOf = (
	{ outline }: Pick<ProgramData, 'outline'>,
	locale: Locale = DEFAULT_LOCALE
): SectionLink[] => [
	...outline,
	{ id: 'more', title: translateUi(locale, 'Learn more') }
];
