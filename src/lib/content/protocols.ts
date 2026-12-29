import type { Component } from 'svelte';
import { LAYERS } from './layers';
import { PROSE_SECTIONS, type LayerId, type ProseSection, type Protocol, type ProtocolData } from './types';

const dataFiles = import.meta.glob<ProtocolData>('./*/data.ts', { eager: true, import: 'default' });
const proseFiles = import.meta.glob<Component>('./*/*.md', { eager: true, import: 'default' });

function loadProse(slug: string, section: ProseSection): Component {
	const content = proseFiles[`./${slug}/${section}.md`];
	if (!content) {
		throw new Error(`src/lib/content/${slug}/ needs a ${section}.md file`);
	}
	return content;
}

function loadProtocol(path: string, data: ProtocolData): Protocol {
	const slug = path.split('/')[1];
	const prose = Object.fromEntries(
		PROSE_SECTIONS.map((section) => [section, loadProse(slug, section)])
	) as Record<ProseSection, Component>;
	return { ...data, slug, prose, c: proseFiles[`./${slug}/c.md`] };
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
