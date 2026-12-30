import { robotsTxt } from '#lib/content/sitemap.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => new Response(robotsTxt(), { headers: { 'content-type': 'text/plain' } });
