import { error } from '@sveltejs/kit';
import { findProgram, PROGRAMS } from '#lib/content/programs.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => PROGRAMS.map(({ slug }) => ({ program: slug }));

export const load: PageLoad = ({ params }) => {
	const program = findProgram(params.program);
	if (!program) {
		error(404, `Netlibrary has no program called “${params.program}”.`);
	}
	return { program };
};
