import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'DHCP',
	fullName: 'Dynamic Host Configuration Protocol',
	layer: 'application',
	companion: false,
	summary:
		'Gives a device an IPv4 address and everything else it needs to use a network, without anyone having to type it in.',
	facts: [
		{ label: 'Carried by', value: 'UDP, ports 67 and 68' },
		{ label: 'Fixed part', value: '240 bytes' },
		{ label: 'Works with', value: 'IPv4 only' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		{ id: 'joining', title: 'Getting an address' },
		{ id: 'lease', title: 'Keeping the address' },
		{ id: 'moving', title: 'Coming back to another network' },
		{ id: 'relay', title: 'When the server is on another network' },
		'header',
		{ id: 'options', title: 'How options are stored' },
		{ id: 'security', title: 'No security' },
		'codes'
	],
	headerTitle: 'Message format',
	headerIntro:
		'Each row is 32 bits. All messages use the same format, in both directions. The two longest fields are shortened here. Pick a field to read what it does.',
	header: [
		{
			id: 'op',
			name: 'Operation',
			bits: 8,
			summary: '1 is a request, 2 is a reply.',
			detail:
				'It only gives the direction, client to server or back. The real kind of message is in option 53.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2132, section: '9.6' }]
		},
		{
			id: 'htype',
			name: 'Hardware type',
			bits: 8,
			summary: 'The kind of network hardware.',
			detail:
				'Uses the same numbers as ARP. Ethernet is 1.',
			cites: [{ rfc: 2131, section: '2' }]
		},
		{
			id: 'hlen',
			name: 'Hardware length',
			bits: 8,
			summary: 'Length of the hardware address, in bytes.',
			detail:
				'6 for Ethernet.',
			cites: [{ rfc: 2131, section: '2' }]
		},
		{
			id: 'hops',
			name: 'Hops',
			bits: 8,
			summary: 'Number of relay agents passed.',
			detail:
				'The client sets it to zero, and each relay agent adds 1.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 1542, section: '4.1.1' }]
		},
		{
			id: 'xid',
			name: 'Transaction ID',
			short: 'xid',
			bits: 32,
			summary: 'Matches replies to requests.',
			detail:
				'A random number that the client chooses. Many clients may be asking at the same time, and the replies can be broadcasts.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2131, section: '4.1' }]
		},
		{
			id: 'secs',
			name: 'Seconds',
			bits: 16,
			summary: 'Seconds since the client started asking.',
			detail:
				'A relay agent may use it to decide whether to forward the request at all.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 1542, section: '4.1.1' }]
		},
		{
			id: 'broadcast',
			name: 'Broadcast flag',
			short: 'BC',
			bits: 1,
			summary: 'Send the reply as a broadcast.',
			detail:
				'For clients that cannot receive a packet sent to an address they do not have yet.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2131, section: '4.1' }]
		},
		{
			id: 'reserved',
			name: 'Reserved',
			bits: 15,
			summary: 'Must be zero.',
			detail:
				'Servers ignore these bits.',
			cites: [{ rfc: 2131, section: '2' }]
		},
		{
			id: 'ciaddr',
			name: 'Client address',
			short: 'ciaddr',
			bits: 32,
			summary: 'The address the client already uses.',
			detail:
				'Zero, unless the client already has a working address: when it renews or gives it back, or asks only for settings.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2131, section: '4.4.5' }]
		},
		{
			id: 'yiaddr',
			name: '“Your” address',
			short: 'yiaddr',
			bits: 32,
			summary: 'The address offered to the client.',
			detail:
				'The most important field of an offer. The server fills it in.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2131, section: '3.1' }]
		},
		{
			id: 'siaddr',
			name: 'Next server address',
			short: 'siaddr',
			bits: 32,
			summary: 'A server to start the computer from.',
			detail:
				'For devices that load their system from the network. It is not necessarily the DHCP server, whose address is in option 54.',
			cites: [{ rfc: 2131, section: '2' }]
		},
		{
			id: 'giaddr',
			name: 'Relay agent address',
			short: 'giaddr',
			bits: 32,
			summary: 'The relay agent that forwarded the request.',
			detail:
				'It tells the server which network the client is on. Zero if there is no relay agent.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 1542, section: '4.1.1' }]
		},
		{
			id: 'chaddr',
			name: 'Client hardware address',
			short: 'chaddr',
			bits: 128,
			summary: 'The MAC address of the client.',
			detail:
				'The space is 16 bytes, but Ethernet uses only the first 6.',
			cites: [{ rfc: 2131, section: '2' }]
		},
		{
			id: 'sname',
			name: 'Server name',
			short: 'sname',
			bits: 512,
			summary: 'Name of the server, as text.',
			detail:
				'Normally empty. Options that do not fit elsewhere can continue here.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2132, section: '9.3' }]
		},
		{
			id: 'file',
			name: 'Boot file',
			short: 'file',
			bits: 1024,
			summary: 'Name of a file to start from, as text.',
			detail:
				'Normally empty, like the server name.',
			cites: [{ rfc: 2131, section: '2' }, { rfc: 2132, section: '9.3' }]
		},
		{
			id: 'cookie',
			name: 'Magic cookie',
			bits: 32,
			summary: 'Always 99, 130, 83, 99.',
			detail:
				'It marks the start of the options. In hexadecimal it is 63 82 53 63.',
			cites: [{ rfc: 2131, section: '3' }, { rfc: 2132, section: '2' }]
		},
		{
			id: 'options',
			name: 'Options',
			bits: null,
			size: 'Varies',
			summary: 'The kind of message and all the settings.',
			detail:
				'Each option has a code, a length and a value. Option 255 marks the end.',
			cites: [{ rfc: 2132, section: '2' }, { rfc: 2131, section: '4.1' }]
		}
	],
	codeSection: {
		title: 'Messages, options and states',
		tables: [
			{
				title: 'Message types',
				valueLabel: 'Type',
				intro: 'The value of option 53, which every DHCP message has.',
				codes: [
					{
						value: '1',
						name: 'DISCOVER',
						meaning: 'Client: is there a DHCP server here?',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.1' }]
					},
					{
						value: '2',
						name: 'OFFER',
						meaning: 'Server: you can have this address.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.1' }]
					},
					{
						value: '3',
						name: 'REQUEST',
						meaning: 'Client: I want this address, or I want to keep it.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '4.3.2' }]
					},
					{
						value: '4',
						name: 'DECLINE',
						meaning: 'Client: someone else is already using this address.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.1' }]
					},
					{
						value: '5',
						name: 'ACK',
						meaning: 'Server: confirmed, with all the settings.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.1' }]
					},
					{
						value: '6',
						name: 'NAK',
						meaning: 'Server: no. Start again.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.1' }]
					},
					{
						value: '7',
						name: 'RELEASE',
						meaning: 'Client: I do not need the address any more.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.1' }]
					},
					{
						value: '8',
						name: 'INFORM',
						meaning: 'Client: I have an address. Give me only the other settings.',
						cites: [{ rfc: 2132, section: '9.6' }, { rfc: 2131, section: '3.4' }]
					}
				]
			},
			{
				title: 'Common options',
				valueLabel: 'Code',
				intro: 'What a home router usually sends, and what a client asks for.',
				codes: [
					{
						value: '1',
						name: 'Subnet mask',
						meaning: 'Which addresses are on the local network.',
						cites: [{ rfc: 2132, section: '3.3' }]
					},
					{
						value: '3',
						name: 'Router',
						meaning: 'The way out to other networks.',
						cites: [{ rfc: 2132, section: '3.5' }]
					},
					{
						value: '6',
						name: 'DNS servers',
						meaning: 'The resolvers to use.',
						cites: [{ rfc: 2132, section: '3.8' }]
					},
					{
						value: '15',
						name: 'Domain name',
						meaning: 'The domain to complete short names with.',
						cites: [{ rfc: 2132, section: '3.17' }]
					},
					{
						value: '42',
						name: 'NTP servers',
						meaning: 'Where to get the time.',
						cites: [{ rfc: 2132, section: '8.3' }]
					},
					{
						value: '50',
						name: 'Requested address',
						meaning: 'The address the client would like.',
						cites: [{ rfc: 2132, section: '9.1' }]
					},
					{
						value: '51',
						name: 'Lease time',
						meaning: 'How long the address is valid, in seconds.',
						cites: [{ rfc: 2132, section: '9.2' }]
					},
					{
						value: '53',
						name: 'Message type',
						meaning: 'One of the eight types above.',
						cites: [{ rfc: 2132, section: '9.6' }]
					},
					{
						value: '54',
						name: 'Server identifier',
						meaning: 'The address of the DHCP server. In a request, it says which offer was accepted.',
						cites: [{ rfc: 2132, section: '9.7' }]
					},
					{
						value: '55',
						name: 'Parameter request list',
						meaning: 'The options the client wants to receive.',
						cites: [{ rfc: 2132, section: '9.8' }]
					},
					{
						value: '58',
						name: 'Renewal time (T1)',
						meaning: 'When to start asking the same server for more time.',
						cites: [{ rfc: 2132, section: '9.11' }]
					},
					{
						value: '59',
						name: 'Rebinding time (T2)',
						meaning: 'When to start asking any server.',
						cites: [{ rfc: 2132, section: '9.12' }]
					},
					{
						value: '61',
						name: 'Client identifier',
						meaning: 'Identifies the client, instead of its MAC address.',
						cites: [{ rfc: 2132, section: '9.14' }]
					},
					{
						value: '121',
						name: 'Classless routes',
						meaning: 'Routes to other networks.',
						cites: [{ rfc: 3442 }]
					},
					{
						value: '255',
						name: 'End',
						meaning: 'Nothing follows.',
						cites: [{ rfc: 2132, section: '3.2' }]
					}
				]
			},
			{
				title: 'Client states',
				valueLabel: 'Address',
				intro: 'Whether the client has an address it can use in each state.',
				codes: [
					{
						value: 'No',
						name: 'INIT',
						meaning: 'Starting from nothing.',
						cites: [{ rfc: 2131, section: '4.4' }]
					},
					{
						value: 'No',
						name: 'SELECTING',
						meaning: 'Asked for servers and is collecting offers.',
						cites: [{ rfc: 2131, section: '4.4' }]
					},
					{
						value: 'No',
						name: 'REQUESTING',
						meaning: 'Chose an offer and is waiting for the confirmation.',
						cites: [{ rfc: 2131, section: '4.4' }]
					},
					{
						value: 'Yes',
						name: 'BOUND',
						meaning: 'Has an address and does not need to do anything.',
						cites: [{ rfc: 2131, section: '4.4' }]
					},
					{
						value: 'Yes',
						name: 'RENEWING',
						meaning: 'Is asking the same server for more time.',
						cites: [{ rfc: 2131, section: '4.4' }, { rfc: 2131, section: '4.4.5' }]
					},
					{
						value: 'Yes',
						name: 'REBINDING',
						meaning: 'Is asking any server for more time.',
						cites: [{ rfc: 2131, section: '4.4' }, { rfc: 2131, section: '4.4.5' }]
					},
					{
						value: 'No',
						name: 'INIT-REBOOT',
						meaning: 'Remembers an address from before a restart.',
						cites: [{ rfc: 2131, section: '4.4' }, { rfc: 2131, section: '4.4.2' }]
					},
					{
						value: 'No',
						name: 'REBOOTING',
						meaning: 'Asked whether that address is still valid.',
						cites: [{ rfc: 2131, section: '4.4' }, { rfc: 2131, section: '4.4.2' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 2131, role: 'Defines DHCP. The current specification.' },
		{ rfc: 2132, role: 'Defines the options.' },
		{ rfc: 951, role: 'Defines BOOTP, the protocol DHCP grew from.' },
		{ rfc: 1531, role: 'The first specification, from October 1993.' },
		{ rfc: 1541, role: 'A corrected edition, from the same month.' },
		{ rfc: 1542, role: 'Defines relay agents.' },
		{ rfc: 3396, role: 'Defines how to send options longer than 255 bytes.' },
		{ rfc: 3442, role: 'Defines the option for routes.' },
		{ rfc: 3927, role: 'Defines the addresses that devices choose without a server.' },
		{ rfc: 5227, role: 'Defines how to check that an address is free.' },
		{ rfc: 9915, role: 'Defines DHCP for IPv6, a separate protocol.' }
	],
	beej: [
		'broadcast-packetshello-world',
		'byte-order'
	]
};

export default data;
