import { error } from '@sveltejs/kit';
import { loadLibrary } from '#lib/content/library.ts';
import { loadProgramProse } from '#lib/content/prose.ts';
import { programSectionsOf } from '#lib/content/sections.ts';
import { LOCALES } from '#lib/i18n/locales.ts';
import { translateUi } from '#lib/i18n/ui.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = async () => {
	const { programs } = await loadLibrary('en');
	return LOCALES.flatMap(({ id }) =>
		programs.map(({ slug }) => ({ program: slug, ...(id !== 'en' && { lang: id }) }))
	);
};

export const load: PageLoad = async ({ params, parent }) => {
	const { library } = await parent();
	const program = library.programs.find(({ slug }) => slug === params.program);
	if (!program) {
		error(404, translateUi(library.locale, 'Netlibrary has no program called “{name}”.', { name: params.program }));
	}
	const prose = await loadProgramProse(program.slug, programSectionsOf(program), library.locale);
	return { program, prose };
};
