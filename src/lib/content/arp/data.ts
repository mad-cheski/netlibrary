import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'ARP',
	fullName: 'Address Resolution Protocol',
	layer: 'link',
	companion: true,
	summary:
		'Finds the MAC address that belongs to an IPv4 address, so a packet can be placed in an Ethernet frame.',
	facts: [
		{ label: 'EtherType', value: '0x0806' },
		{ label: 'Packet size', value: '28 bytes for IPv4 over Ethernet' },
		{ label: 'Reach', value: 'One local network' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the frame' },
		'header',
		{ id: 'finding', title: 'Finding a MAC address' },
		{ id: 'cache', title: 'Remembering the answer' },
		{ id: 'claiming', title: 'Claiming an address' },
		'codes'
	],
	headerTitle: 'Packet format',
	headerIntro:
		'An ARP packet for IPv4 over Ethernet. Requests and replies share this format. Pick a field to read what it does.',
	header: [
		{
			id: 'hardware-type',
			name: 'Hardware type',
			bits: 16,
			summary: 'The kind of network. 1 means Ethernet.',
			detail:
				'ARP was designed for 10 Mbit/s Ethernet, then generalized to other networks. This field says which kind of hardware address the packet carries.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'protocol-type',
			name: 'Protocol type',
			bits: 16,
			summary: 'The protocol whose address is being resolved.',
			detail:
				'On Ethernet it uses the same numbers as the EtherType field, so 0x0800 means the packet is asking about an IPv4 address.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'hardware-length',
			name: 'Hardware length',
			short: 'HW len',
			bits: 8,
			summary: 'Size of a hardware address in bytes. 6 for Ethernet.',
			detail:
				'Strictly redundant, because the hardware type already implies it. The RFC keeps it for consistency checks and for network monitoring.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'protocol-length',
			name: 'Protocol length',
			short: 'Proto len',
			bits: 8,
			summary: 'Size of a protocol address in bytes. 4 for IPv4.',
			detail:
				'Together with the hardware length, it lets a monitoring tool split the packet into addresses without knowing the protocol.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'operation',
			name: 'Operation',
			bits: 16,
			summary: '1 for a request, 2 for a reply.',
			detail:
				'A receiver looks at this field last. It stores the sender’s addresses first, because if A wants to talk to B, B will probably need to talk to A.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'sender-hardware',
			name: 'Sender hardware address',
			short: 'Sender MAC',
			bits: 48,
			summary: 'MAC address of the device sending this packet.',
			detail:
				'In a reply, this is the answer the requester was looking for. In a request, it lets the target learn the requester’s address without asking back.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'sender-protocol',
			name: 'Sender protocol address',
			short: 'Sender IP',
			bits: 32,
			summary: 'IPv4 address of the device sending this packet.',
			detail:
				'Paired with the sender hardware address to form a table entry. An ARP probe sets it to all zeros, to avoid polluting other hosts’ tables while the address is still being checked.',
			cites: [{ rfc: 826 }, { rfc: 5227, section: '1.1' }]
		},
		{
			id: 'target-hardware',
			name: 'Target hardware address',
			short: 'Target MAC',
			bits: 48,
			summary: 'MAC address of the intended receiver, if known.',
			detail:
				'It has no meaning in a request, since it is exactly what the sender is asking for. In a reply it holds the address of the device that asked.',
			cites: [{ rfc: 826 }]
		},
		{
			id: 'target-protocol',
			name: 'Target protocol address',
			short: 'Target IP',
			bits: 32,
			summary: 'The IPv4 address being asked about.',
			detail:
				'Every device on the network receives the request and compares this field with its own address. Only the device that owns the address replies.',
			cites: [{ rfc: 826 }]
		}
	],
	codeSection: {
		title: 'Operation codes',
		tables: [
			{
				title: 'Values of the operation field',
				valueLabel: 'Code',
				intro:
					'ARP has no flag bits. The operation field plays that role and says what the packet is for.',
				codes: [
					{
						value: '1',
						name: 'Request',
						meaning: 'Who has this IPv4 address? Sent to every device on the network.',
						cites: [{ rfc: 826 }]
					},
					{
						value: '2',
						name: 'Reply',
						meaning: 'I have it, and this is my MAC address. Sent only to the device that asked.',
						cites: [{ rfc: 826 }]
					},
					{
						value: '24, 25',
						name: 'OP_EXP1, OP_EXP2',
						meaning: 'Set aside for experiments.',
						cites: [{ rfc: 5494, section: '3' }]
					},
					{
						value: '0, 65535',
						name: 'Reserved',
						meaning: 'Never assigned to an operation.',
						cites: [{ rfc: 5494, section: '3' }]
					}
				]
			},
			{
				title: 'Special uses of a request',
				valueLabel: 'Sender IP',
				intro:
					'Both of these are ordinary requests (operation 1). What sets them apart is the sender IPv4 address.',
				codes: [
					{
						value: '0.0.0.0',
						name: 'ARP probe',
						meaning: 'Is anyone using this address? I would like to.',
						cites: [{ rfc: 5227, section: '1.1' }]
					},
					{
						value: 'Same as target',
						name: 'ARP announcement',
						meaning: 'I am now using this address. Update your tables.',
						cites: [{ rfc: 5227, section: '1.1' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 826, role: 'Defines ARP: packet format, sending and receiving.' },
		{ rfc: 894, role: 'Recommends ARP for IPv4 over Ethernet.' },
		{ rfc: 1122, role: 'Sets rules for the ARP cache, request rate and packet queue.' },
		{ rfc: 5227, role: 'Uses ARP to detect two hosts with the same IPv4 address.' },
		{ rfc: 5494, role: 'Sets how new ARP values are assigned.' }
	],
	beej: [
		'byte-order'
	]
};

export default data;
