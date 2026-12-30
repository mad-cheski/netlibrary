/** The languages of the site. English is the original, and has no prefix in the address. */
export const LOCALES = [
	{ id: 'en', name: 'English', tag: 'en' },
	{ id: 'pt-br', name: 'Português', tag: 'pt-BR' }
] as const;
export type Locale = (typeof LOCALES)[number]['id'];

export const DEFAULT_LOCALE: Locale = 'en';

const prefixOf = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `/${locale}`);

/** The address of a page in one language. Takes the address of the English page. */
export const localized = (locale: Locale, path: string): string =>
	path === '/' ? prefixOf(locale) || '/' : `${prefixOf(locale)}${path}`;

export function localeOf(pathname: string): Locale {
	const first = pathname.split('/')[1];
	return LOCALES.find(({ id }) => id === first)?.id ?? DEFAULT_LOCALE;
}

/** The address of the English page. */
export const unlocalized = (pathname: string): string => pathname.slice(prefixOf(localeOf(pathname)).length) || '/';

/** The name of the language for browsers and search engines, such as "pt-BR". */
export const languageTag = (locale: Locale): string => LOCALES.find(({ id }) => id === locale)?.tag ?? DEFAULT_LOCALE;
