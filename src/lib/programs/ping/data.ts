import type { ProgramData } from '../../content/types';

const data: ProgramData = {
	name: 'Ping',
	summary: 'Asks another computer for a sign of life and measures how long the answer takes, without administrator rights.',
	order: 5,
	socket: 'datagram',
	layer: 'internet',
	language: 'C',
	protocols: ['icmp', 'ipv4'],
	outline: [
		{ id: 'plan', title: 'What happens' },
		{ id: 'address', title: '1. Find the address' },
		{ id: 'socket', title: '2. Open a socket for ICMP' },
		{ id: 'clock', title: '3. Get a good clock' },
		{ id: 'ask', title: '4. Ask and measure' },
		{ id: 'main', title: '5. Repeat and count' },
		{ id: 'run', title: 'Run it' },
		{ id: 'limits', title: 'What is missing' }
	],
	beej: ['socket', 'sendtorecv', 'getaddrinfoprepare-to-launch']
};

export default data;
