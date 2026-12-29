import { createSocket } from 'node:dgram';
import { once } from 'node:events';

/** Opens a socket on this computer only. Port 0 lets the system pick a free one. */
export async function openUdp(port = 0) {
	const socket = createSocket('udp4');
	socket.bind(port, '127.0.0.1');
	await once(socket, 'listening'); // fails if the port is taken
	return socket;
}
