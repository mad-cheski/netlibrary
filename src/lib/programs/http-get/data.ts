import type { ProgramData } from '../../content/types';

const data: ProgramData = {
	name: 'HTTP GET',
	summary: 'Downloads a page by writing the request by hand, with nothing between you and the text of HTTP.',
	order: 1,
	socket: 'stream',
	layer: 'application',
	language: 'C',
	protocols: ['http', 'tcp', 'dns'],
	outline: [
		{ id: 'plan', title: 'What happens' },
		{ id: 'address', title: '1. Find the address' },
		{ id: 'connect', title: '2. Open the connection' },
		{ id: 'request', title: '3. Write the request' },
		{ id: 'send', title: '4. Send all of it' },
		{ id: 'answer', title: '5. Read the answer' },
		{ id: 'main', title: '6. Put it together' },
		{ id: 'run', title: 'Run it' },
		{ id: 'limits', title: 'What is missing' }
	],
	beej: ['getaddrinfoprepare-to-launch', 'connect', 'sendrecv', 'sendall', 'a-simple-stream-client']
};

export default data;
