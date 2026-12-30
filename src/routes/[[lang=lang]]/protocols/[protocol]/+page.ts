import { error } from '@sveltejs/kit';
import { loadLibrary } from '#lib/content/library.ts';
import { loadProtocolProse } from '#lib/content/prose.ts';
import { sectionsOf } from '#lib/content/sections.ts';
import { LOCALES } from '#lib/i18n/locales.ts';
import { translateUi } from '#lib/i18n/ui.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = async () => {
	const { protocols } = await loadLibrary('en');
	return LOCALES.flatMap(({ id }) =>
		protocols.map(({ slug }) => ({ protocol: slug, ...(id !== 'en' && { lang: id }) }))
	);
};

export const load: PageLoad = async ({ params, parent }) => {
	const { library } = await parent();
	const protocol = library.protocols.find(({ slug }) => slug === params.protocol);
	if (!protocol) {
		error(404, translateUi(library.locale, 'Netlibrary has no page for “{name}”.', { name: params.protocol }));
	}
	const prose = await loadProtocolProse(protocol.slug, sectionsOf(protocol), library.locale);
	return { protocol, prose };
};
