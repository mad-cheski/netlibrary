import type { Catalog } from './translate';

/** Every Portuguese catalog, by the path of its file. Loaded only by readers of the Portuguese pages. */
export const CATALOGS = import.meta.glob<Catalog>(['./pt-br.json', './*/pt-br.json', '../programs/*/pt-br.json'], {
	eager: true,
	import: 'default'
});
