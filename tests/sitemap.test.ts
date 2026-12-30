import { globSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { loadLibrary } from '../src/lib/content/library';
import { SITE_ORIGIN } from '../src/lib/content/links';
import { robotsTxt, sitemapPaths, sitemapXml } from '../src/lib/content/sitemap';

const ROUTES = fileURLToPath(new URL('../src/routes', import.meta.url));
const library = await loadLibrary('en');
const paths = sitemapPaths(library);

describe('the sitemap', () => {
	test.each(globSync('**/+page.{svelte,md}', { cwd: ROUTES }))('has the pages of %s', (file) => {
		const route = file
			.replace('[[lang=lang]]/', '')
			.replace(/\/?\+page\.\w+$/, '')
			.replace(/\[[^\]]+\]/g, '[^/]+');
		expect(paths).toContainEqual(expect.stringMatching(new RegExp(`^/${route}$`)));
	});

	test('has every protocol and program', () => {
		expect(paths).toEqual(expect.arrayContaining(library.protocols.map(({ slug }) => `/protocols/${slug}`)));
		expect(paths).toEqual(expect.arrayContaining(library.programs.map(({ slug }) => `/programs/${slug}`)));
	});

	test('has each page in every language, once', () => {
		expect(paths).toContain('/pt-br');
		expect(paths).toContain('/pt-br/protocols/tcp');
		expect(paths).toContain('/pt-br/programs/ping');
		expect(new Set(paths).size).toBe(paths.length);
	});

	test('writes full addresses', () => {
		const xml = sitemapXml(['/', '/pt-br']);
		expect(xml).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
		expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, address]) => address)).toEqual([
			`${SITE_ORIGIN}/`,
			`${SITE_ORIGIN}/pt-br`
		]);
	});
});

test('robots.txt lets every crawler in and leads to the sitemap', () => {
	expect(robotsTxt()).toBe(`User-agent: *\nDisallow:\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
});
