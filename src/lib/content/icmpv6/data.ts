import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'ICMPv6',
	fullName: 'Internet Control Message Protocol for IPv6',
	layer: 'internet',
	companion: true,
	summary:
		'Reports delivery problems for IPv6, and also finds neighbors and routers, the jobs that ARP and others do for IPv4.',
	facts: [
		{ label: 'IP protocol number', value: '58' },
		{ label: 'Smallest header', value: '4 bytes' },
		{ label: 'Includes', value: 'Neighbor Discovery' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		'header',
		{ id: 'finding', title: 'Finding a neighbor' },
		{ id: 'duplicate', title: 'An address that is already taken' },
		{ id: 'cache', title: 'Is my neighbor still there?' },
		{ id: 'redirect', title: 'A better router' },
		{ id: 'errors', title: 'Errors and firewalls' },
		'codes'
	],
	headerTitle: 'Message format',
	headerIntro:
		'A neighbor solicitation, the message that asks for a MAC address. Every ICMPv6 message starts with the same first row. What follows depends on the type. Pick a field to read what it does.',
	header: [
		{
			id: 'type',
			name: 'Type',
			bits: 8,
			summary: 'What kind of message this is.',
			detail:
				'Errors use 0 to 127 and all other messages use 128 to 255, so the first bit already tells them apart. A neighbor solicitation is 135.',
			cites: [{ rfc: 4443, section: '2.1' }, { rfc: 4861, section: '4.3' }]
		},
		{
			id: 'code',
			name: 'Code',
			bits: 8,
			summary: 'The specific reason, within the type.',
			detail:
				'For type 1 (destination unreachable), code 4 means that no program is listening on the port. Neighbor messages always use 0.',
			cites: [{ rfc: 4443, section: '3.1' }, { rfc: 4861, section: '4.3' }]
		},
		{
			id: 'checksum',
			name: 'Checksum',
			bits: 16,
			summary: 'Detects errors in the message and in the IPv6 addresses.',
			detail:
				'ICMP for IPv4 covers only its own message. ICMPv6 adds a pseudo-header with both addresses, because the IPv6 header has no checksum.',
			cites: [{ rfc: 4443, section: '2.3' }, { rfc: 8200, section: '8.1' }]
		},
		{
			id: 'reserved',
			name: 'Reserved',
			bits: 32,
			summary: 'Must be zero in this message.',
			detail:
				'These four bytes depend on the type. An echo request puts its identifier and sequence number here, and a neighbor advertisement puts its three flags here.',
			cites: [{ rfc: 4861, section: '4.3' }, { rfc: 4443, section: '4.1' }]
		},
		{
			id: 'target',
			name: 'Target address',
			short: 'Target',
			bits: 128,
			summary: 'The IPv6 address whose MAC address is wanted.',
			detail:
				'It is never a multicast address.',
			cites: [{ rfc: 4861, section: '4.3' }]
		},
		{
			id: 'options',
			name: 'Options',
			bits: null,
			size: 'Any multiple of 8 bytes',
			summary: 'Extra data, such as the MAC address of the sender.',
			detail:
				'Each option starts with its type and its length, counted in units of 8 bytes. A receiver ignores the options it does not know.',
			cites: [{ rfc: 4861, section: '4.3' }, { rfc: 4861, section: '4.6' }]
		}
	],
	codeSection: {
		title: 'Types, codes and flags',
		tables: [
			{
				title: 'Error messages',
				valueLabel: 'Type',
				intro: 'Types below 128 report a problem with a packet.',
				codes: [
					{
						value: '1',
						name: 'Destination unreachable',
						meaning: 'The packet could not be delivered. The code says why.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '2',
						name: 'Packet too big',
						meaning: 'The next link cannot carry the packet. The message includes the size that fits.',
						cites: [{ rfc: 4443, section: '3.2' }]
					},
					{
						value: '3',
						name: 'Time exceeded',
						meaning: 'The hop limit ran out, or fragments did not all arrive in time.',
						cites: [{ rfc: 4443, section: '3.3' }]
					},
					{
						value: '4',
						name: 'Parameter problem',
						meaning: 'A header has a value the receiver cannot process. A pointer shows which byte.',
						cites: [{ rfc: 4443, section: '3.4' }]
					}
				]
			},
			{
				title: 'Queries and Neighbor Discovery',
				valueLabel: 'Type',
				intro: 'Types from 128 up ask, answer or announce.',
				codes: [
					{
						value: '128',
						name: 'Echo request',
						meaning: 'Asks a device to send the same data back. This is ping.',
						cites: [{ rfc: 4443, section: '4.1' }]
					},
					{
						value: '129',
						name: 'Echo reply',
						meaning: 'The answer to an echo request.',
						cites: [{ rfc: 4443, section: '4.2' }]
					},
					{
						value: '130',
						name: 'Multicast listener query',
						meaning: 'A router asks which multicast groups have members on the link.',
						cites: [{ rfc: 9777, section: '5' }]
					},
					{
						value: '131, 132',
						name: 'Multicast listener report and done, version 1',
						meaning: 'A device joins or leaves a group. Older form of type 143.',
						cites: [{ rfc: 9777, section: '5' }]
					},
					{
						value: '143',
						name: 'Multicast listener report, version 2',
						meaning: 'A device tells routers which groups it belongs to.',
						cites: [{ rfc: 9777, section: '5' }]
					},
					{
						value: '133',
						name: 'Router solicitation',
						meaning: 'Asks routers to announce themselves now.',
						cites: [{ rfc: 4861, section: '4.1' }]
					},
					{
						value: '134',
						name: 'Router advertisement',
						meaning: 'A router announces itself, the network prefix and other settings.',
						cites: [{ rfc: 4861, section: '4.2' }]
					},
					{
						value: '135',
						name: 'Neighbor solicitation',
						meaning: 'Asks for the MAC address of a neighbor, or whether it is still there.',
						cites: [{ rfc: 4861, section: '4.3' }]
					},
					{
						value: '136',
						name: 'Neighbor advertisement',
						meaning: 'The answer, with the MAC address.',
						cites: [{ rfc: 4861, section: '4.4' }]
					},
					{
						value: '137',
						name: 'Redirect',
						meaning: 'A router points to a better first hop for a destination.',
						cites: [{ rfc: 4861, section: '4.5' }]
					}
				]
			},
			{
				title: 'Codes for destination unreachable (type 1)',
				valueLabel: 'Code',
				intro: 'A closed port is code 4 here, but code 3 in ICMP for IPv4.',
				codes: [
					{
						value: '0',
						name: 'No route to destination',
						meaning: 'The router has no route that matches.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '1',
						name: 'Administratively prohibited',
						meaning: 'A rule, such as a firewall filter, blocked the packet.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '2',
						name: 'Beyond scope of source address',
						meaning: 'For example, a packet from a link-local address would have to leave its link.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '3',
						name: 'Address unreachable',
						meaning: 'Any other reason, such as a neighbor that does not answer.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '4',
						name: 'Port unreachable',
						meaning: 'No program is listening on that port.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '5',
						name: 'Source address failed policy',
						meaning: 'A filter does not accept packets from this source address.',
						cites: [{ rfc: 4443, section: '3.1' }]
					},
					{
						value: '6',
						name: 'Reject route to destination',
						meaning: 'The router is configured to reject everything for that prefix.',
						cites: [{ rfc: 4443, section: '3.1' }]
					}
				]
			},
			{
				title: 'Flags of a neighbor advertisement (type 136)',
				valueLabel: 'Bit',
				intro: 'The first three bits after the checksum.',
				codes: [
					{
						value: '0',
						name: 'R, router',
						meaning: 'The sender is a router.',
						cites: [{ rfc: 4861, section: '4.4' }]
					},
					{
						value: '1',
						name: 'S, solicited',
						meaning: 'This answers a solicitation, so it proves that the neighbor can be reached.',
						cites: [{ rfc: 4861, section: '4.4' }]
					},
					{
						value: '2',
						name: 'O, override',
						meaning: 'Replace the MAC address in the cache with this one.',
						cites: [{ rfc: 4861, section: '4.4' }]
					}
				]
			},
			{
				title: 'Neighbor Discovery options',
				valueLabel: 'Type',
				intro: 'Each one adds a piece of information to a message.',
				codes: [
					{
						value: '1',
						name: 'Source link-layer address',
						meaning: 'The MAC address of the sender.',
						cites: [{ rfc: 4861, section: '4.6.1' }]
					},
					{
						value: '2',
						name: 'Target link-layer address',
						meaning: 'The MAC address of the target.',
						cites: [{ rfc: 4861, section: '4.6.1' }]
					},
					{
						value: '3',
						name: 'Prefix information',
						meaning: 'A network prefix, and whether devices may build addresses from it.',
						cites: [{ rfc: 4861, section: '4.6.2' }]
					},
					{
						value: '4',
						name: 'Redirected header',
						meaning: 'The start of the packet that caused a redirect.',
						cites: [{ rfc: 4861, section: '4.6.3' }]
					},
					{
						value: '5',
						name: 'MTU',
						meaning: 'The packet size that every device on the link should use.',
						cites: [{ rfc: 4861, section: '4.6.4' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 4443, role: 'Defines ICMPv6: errors and echo.' },
		{ rfc: 1885, role: 'The first specification, from December 1995.' },
		{ rfc: 2463, role: 'The second edition, from December 1998.' },
		{ rfc: 2464, role: 'Maps multicast groups to Ethernet addresses.' },
		{ rfc: 3542, role: 'Describes how C programs use ICMPv6 sockets.' },
		{ rfc: 4291, role: 'Defines the solicited-node group.' },
		{ rfc: 4861, role: 'Defines Neighbor Discovery.' },
		{ rfc: 4862, role: 'Defines how a device checks that its address is free.' },
		{ rfc: 4890, role: 'Says which messages a firewall should let through.' },
		{ rfc: 8200, role: 'Defines IPv6 and the pseudo-header.' },
		{ rfc: 9777, role: 'Defines the messages for multicast groups.' }
	],
	beej: [
		'byte-order',
		'jumping-from-ipv4-to-ipv6'
	]
};

export default data;
