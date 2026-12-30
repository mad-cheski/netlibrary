import { loadLibrary } from '#lib/content/library.ts';
import { localeOf } from '#lib/i18n/locales.ts';
import type { LayoutLoad } from './$types';

export const prerender = true;

export const load: LayoutLoad = async ({ url }) => ({ library: await loadLibrary(localeOf(url.pathname)) });
