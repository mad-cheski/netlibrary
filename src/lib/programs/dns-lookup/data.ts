import type { ProgramData } from '../../content/types';

const data: ProgramData = {
	name: 'DNS lookup',
	summary: 'Finds the address of a name by building the question byte by byte and sending it in one UDP datagram.',
	order: 4,
	socket: 'datagram',
	layer: 'application',
	language: 'C',
	protocols: ['dns', 'udp'],
	outline: [
		{ id: 'plan', title: 'What happens' },
		{ id: 'question', title: '1. Write the question' },
		{ id: 'socket', title: '2. Open a socket' },
		{ id: 'check', title: '3. Recognize the answer' },
		{ id: 'ask', title: '4. Ask, and ask again' },
		{ id: 'records', title: '5. Read the addresses' },
		{ id: 'main', title: '6. Put it together' },
		{ id: 'run', title: 'Run it' },
		{ id: 'limits', title: 'What is missing' }
	],
	beej: ['sendtorecv', 'datagram', 'byte-order']
};

export default data;
