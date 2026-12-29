import { error } from '@sveltejs/kit';
import { findProtocol, PROTOCOLS } from '#lib/content/protocols.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => PROTOCOLS.map(({ slug }) => ({ protocol: slug }));

export const load: PageLoad = ({ params }) => {
	const protocol = findProtocol(params.protocol);
	if (!protocol) {
		error(404, `Netlibrary has no page for “${params.protocol}”.`);
	}
	return { protocol };
};
