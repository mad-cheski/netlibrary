import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'ICMP',
	fullName: 'Internet Control Message Protocol',
	layer: 'internet',
	companion: true,
	summary:
		'Reports delivery problems back to the sender of an IPv4 packet, and answers simple questions such as “are you there?”',
	facts: [
		{ label: 'IP protocol number', value: '1' },
		{ label: 'Header size', value: '8 bytes' },
		{ label: 'Best known use', value: 'ping and traceroute' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		'header',
		{ id: 'errors', title: 'Reporting an error' },
		{ id: 'ping', title: 'Ping' },
		{ id: 'traceroute', title: 'Traceroute' },
		{ id: 'mtu', title: 'Finding the path MTU' },
		'codes'
	],
	headerTitle: 'Message format',
	headerIntro:
		'An echo message, the one ping sends. Every ICMP message starts with the same first row. What follows depends on the type. Pick a field to read what it does.',
	header: [
		{
			id: 'type',
			name: 'Type',
			bits: 8,
			summary: 'What kind of message this is.',
			detail:
				'It decides the format of everything after the checksum. An echo request is 8 and its reply is 0. A host silently discards a message whose type it does not know.',
			cites: [{ rfc: 792, page: 14 }, { rfc: 1122, section: '3.2.2', page: 38 }]
		},
		{
			id: 'code',
			name: 'Code',
			bits: 8,
			summary: 'The specific reason, within the type.',
			detail:
				'For type 3 (destination unreachable), code 1 means the host cannot be reached and code 3 means the port is closed. Echo messages always use 0.',
			cites: [{ rfc: 792, page: 4 }, { rfc: 792, page: 14 }]
		},
		{
			id: 'checksum',
			name: 'Checksum',
			bits: 16,
			summary: 'Detects errors in the whole ICMP message.',
			detail:
				'Calculated like the IPv4 header checksum, but over the entire message, starting at the type field and including the data.',
			cites: [{ rfc: 792, page: 14 }]
		},
		{
			id: 'identifier',
			name: 'Identifier',
			bits: 16,
			summary: 'Tells one ping session from another.',
			detail:
				'The sender chooses it and the reply returns it unchanged. The RFC compares it to a port in TCP or UDP.',
			cites: [{ rfc: 792, page: 15 }]
		},
		{
			id: 'sequence',
			name: 'Sequence number',
			bits: 16,
			summary: 'Tells one request from the next.',
			detail:
				'It can go up by one with each request. The reply returns the same number, so the sender can spot which requests got no answer.',
			cites: [{ rfc: 792, page: 15 }]
		},
		{
			id: 'data',
			name: 'Data',
			bits: null,
			size: 'Any length',
			summary: 'Returned unchanged in the reply.',
			detail:
				'The content has no meaning to the receiver, which must send all of it back in the echo reply.',
			cites: [{ rfc: 792, page: 15 }, { rfc: 1122, section: '3.2.2.6', page: 43 }]
		}
	],
	codeSection: {
		title: 'Types and codes',
		tables: [
			{
				title: 'Message types',
				valueLabel: 'Type',
				intro:
					'ICMP has no flag bits. Type and code do that work. Errors report a problem with a packet, and queries expect an answer.',
				codes: [
					{
						value: '0',
						name: 'Echo reply',
						meaning: 'Query. The answer to an echo request.',
						cites: [{ rfc: 792, page: 14 }]
					},
					{
						value: '3',
						name: 'Destination unreachable',
						meaning: 'Error. The packet could not be delivered. The code says why.',
						cites: [{ rfc: 792, page: 4 }]
					},
					{
						value: '4',
						name: 'Source quench',
						meaning: 'Error. Asked the sender to slow down. Formally deprecated in 2012.',
						cites: [{ rfc: 6633, section: '1' }],
						deprecated: true
					},
					{
						value: '5',
						name: 'Redirect',
						meaning: 'Error. A better router exists for this destination.',
						cites: [{ rfc: 792, page: 12 }]
					},
					{
						value: '8',
						name: 'Echo request',
						meaning: 'Query. Asks a host to send the same data back.',
						cites: [{ rfc: 792, page: 14 }]
					},
					{
						value: '11',
						name: 'Time exceeded',
						meaning: 'Error. The time to live ran out, or fragments did not all arrive in time.',
						cites: [{ rfc: 792, page: 6 }]
					},
					{
						value: '12',
						name: 'Parameter problem',
						meaning: 'Error. The IPv4 header has an invalid value. A pointer shows which byte.',
						cites: [{ rfc: 792, page: 8 }]
					},
					{
						value: '13, 14',
						name: 'Timestamp and reply',
						meaning: 'Query. Asks another host for its clock time.',
						cites: [{ rfc: 792, page: 16 }]
					},
					{
						value: '15, 16',
						name: 'Information request and reply',
						meaning: 'Query. Let a host find out its network number. Deprecated in 2013.',
						cites: [
							{ rfc: 6918, section: '2.2' },
							{ rfc: 792, page: 18 }
						],
						deprecated: true
					},
					{
						value: '17, 18',
						name: 'Address mask request and reply',
						meaning: 'Query. Let a host find out its subnet mask. Deprecated in 2013.',
						cites: [{ rfc: 6918, section: '2.4' }],
						deprecated: true
					}
				]
			},
			{
				title: 'Codes for destination unreachable (type 3)',
				valueLabel: 'Code',
				intro: 'Routers usually send codes 0, 1, 4 and 5. The destination host sends 2 and 3.',
				codes: [
					{
						value: '0',
						name: 'Network unreachable',
						meaning: 'The router has no usable route to the destination network.',
						cites: [{ rfc: 792, page: 4 }]
					},
					{
						value: '1',
						name: 'Host unreachable',
						meaning: 'The network was reached, but the host was not.',
						cites: [{ rfc: 792, page: 4 }]
					},
					{
						value: '2',
						name: 'Protocol unreachable',
						meaning: 'The host does not support the protocol inside the packet.',
						cites: [{ rfc: 792, page: 4 }, { rfc: 1122, section: '3.2.2.1', page: 40 }]
					},
					{
						value: '3',
						name: 'Port unreachable',
						meaning: 'No program is listening on that port.',
						cites: [{ rfc: 792, page: 4 }, { rfc: 1122, section: '3.2.2.1', page: 40 }]
					},
					{
						value: '4',
						name: 'Fragmentation needed and DF set',
						meaning: 'The packet is too large for the next link. The message includes that link’s MTU.',
						cites: [{ rfc: 1191, section: '4' }]
					},
					{
						value: '5',
						name: 'Source route failed',
						meaning: 'The route requested in the IPv4 options could not be followed.',
						cites: [{ rfc: 792, page: 4 }]
					},
					{
						value: '6 to 12',
						name: 'Added in 1989',
						meaning:
							'More precise reasons, such as an unknown destination or traffic blocked by an administrator.',
						cites: [{ rfc: 1122, section: '3.2.2.1', page: 40 }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 792, role: 'Defines ICMP and its original message types.' },
		{ rfc: 791, role: 'Defines IPv4, which carries every ICMP message.' },
		{ rfc: 1122, role: 'Sets which ICMP messages a host must send and accept.' },
		{ rfc: 1191, role: 'Adds the next-hop MTU to code 4.' },
		{ rfc: 1812, role: 'Sets which ICMP messages a router must send.' },
		{ rfc: 6633, role: 'Deprecates source quench.' },
		{ rfc: 6918, role: 'Deprecates other unused message types.' }
	],
	beej: [
		'byte-order',
		'socket',
		'sendtorecv'
	]
};

export default data;
