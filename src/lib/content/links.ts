export const SITE_ORIGIN = 'https://netlibrary.mad-cheski.net';

/** Addresses of the English pages, kept in one place so pages and search agree. localized() gives the others. */
export const PROTOCOLS_PATH = '/protocols';
export const PROGRAMS_PATH = '/programs';

export const protocolPath = (slug: string) => `${PROTOCOLS_PATH}/${slug}`;
export const programPath = (slug: string) => `${PROGRAMS_PATH}/${slug}`;
export const fieldAnchor = (id: string) => `field-${id}`;
const slug = (name: string) =>
	name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
export const codeAnchor = (name: string) => `code-${slug(name)}`;
export const tableAnchor = (title: string) => `table-${slug(title)}`;
