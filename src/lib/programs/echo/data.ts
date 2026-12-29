import type { ProgramData } from '../../content/types';

const data: ProgramData = {
	name: 'Echo server and client',
	summary: 'Two programs that talk to each other: one waits for connections, and the other sends lines and gets them back.',
	order: 2,
	socket: 'stream',
	layer: 'transport',
	language: 'C',
	protocols: ['tcp', 'ipv4'],
	outline: [
		{ id: 'plan', title: 'What happens' },
		{ id: 'port', title: '1. Reserve a port' },
		{ id: 'wait', title: '2. Wait for a client' },
		{ id: 'return', title: '3. Send everything back' },
		{ id: 'connect', title: '4. Connect to the server' },
		{ id: 'line', title: '5. Get the whole line back' },
		{ id: 'type', title: '6. Read what you type' },
		{ id: 'run', title: 'Run it' },
		{ id: 'limits', title: 'What is missing' }
	],
	beej: ['listen', 'sendrecv', 'sendall', 'close-and-shutdownget-outta-my-face', 'a-simple-stream-server', 'a-simple-stream-client']
};

export default data;
