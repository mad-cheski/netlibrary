import type { Component } from 'svelte';
import { proseOf } from './prose';
import { getProtocol } from './protocols';
import type { Program, ProgramData, SocketId } from './types';

/** The two kinds of socket that the programs use, with the simplest to understand first. */
export const SOCKETS: readonly { id: SocketId; name: string; constant: string; description: string }[] = [
	{
		id: 'stream',
		name: 'Streams',
		constant: 'SOCK_STREAM',
		description: 'A connection. The bytes arrive in order and none is missing, but nothing marks where a message ends.'
	},
	{
		id: 'datagram',
		name: 'Datagrams',
		constant: 'SOCK_DGRAM',
		description: 'Separate messages. Each one arrives whole or not at all, and the program has to deal with the loss.'
	}
];

const dataFiles = import.meta.glob<ProgramData>('../programs/*/data.ts', { eager: true, import: 'default' });
const proseFiles = import.meta.glob<Component>('../programs/*/*.md', { eager: true, import: 'default' });

function loadProgram(path: string, data: ProgramData): Program {
	const folder = path.slice(0, -'data.ts'.length);
	const slug = folder.split('/').at(-2) ?? '';
	const program = { ...data, slug, prose: proseOf(proseFiles, folder) };
	const missing = program.outline.find(({ id }) => !program.prose[id]);
	if (missing) throw new Error(`src/lib/programs/${slug}/ needs a ${missing.id}.md file`);
	program.protocols.forEach(getProtocol); // fails if one does not exist
	return program;
}

/** Every folder in src/lib/programs with a data.ts file. */
export const PROGRAMS: readonly Program[] = Object.entries(dataFiles)
	.map(([path, data]) => loadProgram(path, data))
	.sort((a, b) => a.order - b.order);

export const findProgram = (slug: string): Program | undefined => PROGRAMS.find((program) => program.slug === slug);

export const programsWithSocket = (socket: SocketId): Program[] => PROGRAMS.filter((program) => program.socket === socket);

export const programsUsing = (protocol: string): Program[] => PROGRAMS.filter(({ protocols }) => protocols.includes(protocol));
