import type { Handle } from '@sveltejs/kit/hooks';
import { languageTag, localeOf } from '#lib/i18n/locales.ts';

/** Tells browsers and screen readers the language of the page. */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', languageTag(localeOf(event.url.pathname)))
	});
