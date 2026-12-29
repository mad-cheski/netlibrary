import type { ProgramData } from '../../content/types';

const data: ProgramData = {
	name: 'HTTPS GET',
	summary: 'The same request as in HTTP GET, inside a channel that nobody else can read, and with proof of who is on the other side.',
	order: 3,
	socket: 'stream',
	layer: 'application',
	language: 'JavaScript',
	protocols: ['tls', 'http', 'tcp'],
	outline: [
		{ id: 'plan', title: 'What happens' },
		{ id: 'channel', title: '1. Open the channel' },
		{ id: 'chain', title: '2. Look at the certificates' },
		{ id: 'details', title: '3. See what was agreed' },
		{ id: 'request', title: '4. Write the request' },
		{ id: 'main', title: '5. Put it together' },
		{ id: 'run', title: 'Run it' },
		{ id: 'refused', title: 'When it says no' },
		{ id: 'limits', title: 'What is missing' }
	],
	beej: []
};

export default data;
