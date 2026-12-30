import { loadLibrary } from '#lib/content/library.ts';
import { sitemapPaths, sitemapXml } from '#lib/content/sitemap.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = async () =>
	new Response(sitemapXml(sitemapPaths(await loadLibrary('en'))), { headers: { 'content-type': 'application/xml' } });
