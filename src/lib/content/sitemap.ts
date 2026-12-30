import { localized, LOCALES } from '#lib/i18n/locales.ts';
import type { Library } from './library';
import { programPath, PROGRAMS_PATH, protocolPath, PROTOCOLS_PATH, SITE_ORIGIN } from './links';

/** The address of every published page, in every language. */
export function sitemapPaths({ protocols, programs }: Pick<Library, 'protocols' | 'programs'>): string[] {
	const english = [
		'/',
		PROTOCOLS_PATH,
		...protocols.map(({ slug }) => protocolPath(slug)),
		PROGRAMS_PATH,
		...programs.map(({ slug }) => programPath(slug))
	];
	return LOCALES.flatMap(({ id }) => english.map((path) => localized(id, path)));
}

/** Each page already names its versions in other languages in its head, so the sitemap does not repeat them. */
export function sitemapXml(paths: readonly string[]): string {
	const urls = paths.map((path) => `\t<url><loc>${SITE_ORIGIN}${path}</loc></url>`);
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>',
		''
	].join('\n');
}

export const robotsTxt = (): string => `User-agent: *\nDisallow:\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
