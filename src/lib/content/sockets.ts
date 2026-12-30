import type { Socket } from './types';

/** The two kinds of socket that the programs use, with the simplest to understand first. */
export const SOCKETS: readonly Socket[] = [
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
