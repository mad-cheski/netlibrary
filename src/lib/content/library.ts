import type { Locale } from '#lib/i18n/locales.ts';
import { LAYERS } from './layers';
import { SOCKETS } from './sockets';
import { translateLayer, translateNamed, translateProgram, translateProtocol, translatorFor, type Catalog } from './translate';
import type { Layer, LayerId, Program, ProgramData, Protocol, ProtocolData, Socket, SocketId } from './types';

/** Everything the site documents, in one language. The text of each page is apart, in prose.ts. */
export interface Library {
	locale: Locale;
	/** From the wire upward. */
	layers: readonly Layer[];
	sockets: readonly Socket[];
	/** From the wire upward. Drafts appear only during development. */
	protocols: readonly Protocol[];
	/** From the first program to read. */
	programs: readonly Program[];
}

const protocolFiles = import.meta.glob<ProtocolData>('./*/data.ts', { eager: true, import: 'default' });
const programFiles = import.meta.glob<ProgramData>('../programs/*/data.ts', { eager: true, import: 'default' });

/** The name of the folder that holds a data.ts file. */
const slugOf = (path: string) => path.split('/').at(-2) ?? '';

const layerRank = ({ layer }: Protocol) => LAYERS.findIndex(({ id }) => id === layer);

/** From the wire upward. Within a layer, main protocols come before the ones that support them. */
function byReadingOrder(a: Protocol, b: Protocol): number {
	return (
		layerRank(a) - layerRank(b) ||
		Number(a.companion) - Number(b.companion) ||
		a.name.localeCompare(b.name, 'en')
	);
}

const ENGLISH: Library = {
	locale: 'en',
	layers: LAYERS,
	sockets: SOCKETS,
	protocols: Object.entries(protocolFiles)
		.map(([path, data]) => ({ ...data, slug: slugOf(path) }))
		.filter(({ draft }) => import.meta.env.DEV || !draft)
		.sort(byReadingOrder),
	programs: Object.entries(programFiles)
		.map(([path, data]) => ({ ...data, slug: slugOf(path) }))
		.sort((a, b) => a.order - b.order)
};

function translateLibrary(locale: Locale, catalogs: Readonly<Record<string, Catalog>>): Library {
	const shared = translatorFor(catalogs[`./${locale}.json`]);
	return {
		locale,
		layers: ENGLISH.layers.map((layer) => translateLayer(layer, shared)),
		sockets: ENGLISH.sockets.map((socket) => translateNamed(socket, shared)),
		protocols: ENGLISH.protocols.map((protocol) =>
			translateProtocol(protocol, translatorFor(catalogs[`./${protocol.slug}/${locale}.json`]))
		),
		programs: ENGLISH.programs.map((program) =>
			translateProgram(program, translatorFor(catalogs[`../programs/${program.slug}/${locale}.json`]))
		)
	};
}

let portuguese: Library | undefined;

export async function loadLibrary(locale: Locale): Promise<Library> {
	if (locale === 'en') return ENGLISH;
	if (!portuguese) {
		const { CATALOGS } = await import('./catalogs.pt-br.ts');
		portuguese = translateLibrary(locale, CATALOGS);
	}
	return portuguese;
}

export function getProtocol({ protocols }: Library, slug: string): Protocol {
	const protocol = protocols.find((candidate) => candidate.slug === slug);
	if (!protocol) throw new Error(`There is no published protocol in src/lib/content/${slug}`);
	return protocol;
}

export const protocolsInLayer = ({ protocols }: Library, layer: LayerId): Protocol[] =>
	protocols.filter((protocol) => protocol.layer === layer);

export const programsWithSocket = ({ programs }: Library, socket: SocketId): Program[] =>
	programs.filter((program) => program.socket === socket);

export const programsUsing = ({ programs }: Library, protocol: string): Program[] =>
	programs.filter(({ protocols }) => protocols.includes(protocol));
