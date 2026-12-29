import type { Component } from 'svelte';
import { LAYERS } from './layers';
import { proseOf } from './prose';
import { sectionsOf } from './sections';
import type { LayerId, Protocol, ProtocolData } from './types';

/** Sections drawn from data.ts, which need no Markdown file. */
const FROM_DATA = ['header', 'codes', 'references'];

const dataFiles = import.meta.glob<ProtocolData>('./*/data.ts', { eager: true, import: 'default' });
const proseFiles = import.meta.glob<Component>('./*/*.md', { eager: true, import: 'default' });

function loadProtocol(path: string, data: ProtocolData): Protocol {
	const slug = path.split('/')[1];
	const protocol = { ...data, slug, prose: proseOf(proseFiles, `./${slug}/`) };
	const missing = sectionsOf(protocol).find(({ id }) => !FROM_DATA.includes(id) && !protocol.prose[id]);
	if (missing) {
		throw new Error(`src/lib/content/${slug}/ needs a ${missing.id}.md file`);
	}
	return protocol;
}

const layerRank = ({ layer }: Protocol) => LAYERS.findIndex(({ id }) => id === layer);

/** From the wire upward. Within a layer, main protocols come before the ones that support them. */
function byReadingOrder(a: Protocol, b: Protocol): number {
	return (
		layerRank(a) - layerRank(b) ||
		Number(a.companion) - Number(b.companion) ||
		a.name.localeCompare(b.name, 'en')
	);
}

/** Every folder in src/lib/content with a data.ts file. Drafts appear only during development. */
export const PROTOCOLS: readonly Protocol[] = Object.entries(dataFiles)
	.map(([path, data]) => loadProtocol(path, data))
	.filter(({ draft }) => import.meta.env.DEV || !draft)
	.sort(byReadingOrder);

export function findProtocol(slug: string): Protocol | undefined {
	return PROTOCOLS.find((protocol) => protocol.slug === slug);
}

export function getProtocol(slug: string): Protocol {
	const protocol = findProtocol(slug);
	if (!protocol) throw new Error(`There is no published protocol in src/lib/content/${slug}`);
	return protocol;
}

export function protocolsInLayer(layer: LayerId): Protocol[] {
	return PROTOCOLS.filter((protocol) => protocol.layer === layer);
}
