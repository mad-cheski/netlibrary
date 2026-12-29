import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'IPv6',
	fullName: 'Internet Protocol, version 6',
	layer: 'internet',
	companion: false,
	summary:
		'Does the job of IPv4 with addresses four times as long, a simpler header and hosts that configure themselves.',
	facts: [
		{ label: 'Address size', value: '128 bits' },
		{ label: 'Header size', value: '40 bytes' },
		{ label: 'Smallest link MTU', value: '1280 bytes' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the frame' },
		'header',
		{ id: 'addresses', title: 'Addresses' },
		{ id: 'autoconfiguration', title: 'Getting an address' },
		{ id: 'neighbors', title: 'Finding a MAC address' },
		{ id: 'extensions', title: 'A chain of headers' },
		{ id: 'large', title: 'When a packet is too large' },
		{ id: 'checksum', title: 'Checksums' },
		'codes'
	],
	headerTitle: 'Header',
	headerIntro:
		'Each row is 32 bits. The header is always these ten rows, and the two addresses take eight of them. Pick a field to read what it does.',
	header: [
		{
			id: 'version',
			name: 'Version',
			short: 'Ver',
			bits: 4,
			summary: 'Format of the header. Always 6.',
			detail:
				'It sits in the same place as in IPv4, so a receiver can tell the two apart from the first four bits.',
			cites: [{ rfc: 8200, section: '3' }]
		},
		{
			id: 'dscp',
			name: 'Differentiated services code point',
			short: 'DSCP',
			bits: 6,
			summary: 'How routers should prioritize the packet.',
			detail:
				'The first six bits of the byte that RFC 8200 calls Traffic Class. The values mean the same as in IPv4.',
			cites: [{ rfc: 8200, section: '7' }, { rfc: 2474, section: '3' }]
		},
		{
			id: 'ecn',
			name: 'Explicit congestion notification',
			short: 'ECN',
			bits: 2,
			summary: 'Lets a router signal congestion without dropping the packet.',
			detail:
				'The last two bits of Traffic Class. They work as in IPv4: if the sender marked the packet as ECN-capable, a congested router can change the mark to 11 instead of discarding it.',
			cites: [{ rfc: 8200, section: '7' }, { rfc: 3168, section: '5' }]
		},
		{
			id: 'flow-label',
			name: 'Flow label',
			bits: 20,
			summary: 'Marks packets that belong to the same flow.',
			detail:
				'A router can use the label and the two addresses to keep a flow on one path, without looking inside the packet. Zero means that the sender did not label it.',
			cites: [{ rfc: 8200, section: '6' }, { rfc: 6437, section: '2' }]
		},
		{
			id: 'payload-length',
			name: 'Payload length',
			bits: 16,
			summary: 'Length of everything after this header, in bytes.',
			detail:
				'Unlike the total length in IPv4, it does not count the header itself. Extension headers do count as payload.',
			cites: [{ rfc: 8200, section: '3' }]
		},
		{
			id: 'next-header',
			name: 'Next header',
			short: 'Next',
			bits: 8,
			summary: 'What comes right after this header.',
			detail:
				'It can name a protocol, such as 6 for TCP, or an extension header, such as 44 for a fragment. Protocols use the same numbers as in IPv4.',
			cites: [{ rfc: 8200, section: '3' }, { rfc: 8200, section: '4' }]
		},
		{
			id: 'hop-limit',
			name: 'Hop limit',
			short: 'Hops',
			bits: 8,
			summary: 'How many more routers may forward the packet.',
			detail:
				'Every router lowers it by one and discards the packet when it reaches zero. It is the time to live from IPv4, renamed to match what it does.',
			cites: [{ rfc: 8200, section: '3' }, { rfc: 8200, section: '8.2' }]
		},
		{
			id: 'source',
			name: 'Source address',
			short: 'Source',
			bits: 128,
			summary: 'The IPv6 address of the sender.',
			detail:
				'While a device has no address yet, it uses the unspecified address, written as two colons (::).',
			cites: [{ rfc: 8200, section: '3' }, { rfc: 4291, section: '2.5.2' }]
		},
		{
			id: 'destination',
			name: 'Destination address',
			short: 'Destination',
			bits: 128,
			summary: 'The IPv6 address the packet is going to.',
			detail:
				'It can name one device or a multicast group. With a routing header, it is the next stop on the list, not always the final destination.',
			cites: [{ rfc: 8200, section: '3' }, { rfc: 8200, section: '4.4' }]
		}
	],
	codeSection: {
		title: 'Next headers and addresses',
		tables: [
			{
				title: 'Next header values',
				valueLabel: 'Value',
				intro: 'The first six are extension headers. The others say that the chain ends there.',
				codes: [
					{
						value: '0',
						name: 'Hop-by-hop options',
						meaning: 'Options that routers on the path may read. Must come right after the IPv6 header.',
						cites: [{ rfc: 8200, section: '4.3' }]
					},
					{
						value: '43',
						name: 'Routing',
						meaning: 'Lists nodes to visit on the way.',
						cites: [{ rfc: 8200, section: '4.4' }]
					},
					{
						value: '44',
						name: 'Fragment',
						meaning: 'The packet is one piece of a larger one.',
						cites: [{ rfc: 8200, section: '4.5' }]
					},
					{
						value: '60',
						name: 'Destination options',
						meaning: 'Options for the destination only.',
						cites: [{ rfc: 8200, section: '4.6' }]
					},
					{
						value: '51',
						name: 'Authentication (AH)',
						meaning: 'Proves who sent the packet and that nothing changed, except fields that routers update.',
						cites: [{ rfc: 4302, section: '2' }, { rfc: 4302, section: '1' }]
					},
					{
						value: '50',
						name: 'Encrypted payload (ESP)',
						meaning: 'What follows is usually encrypted, so others on the path cannot read it.',
						cites: [{ rfc: 4303, section: '2' }, { rfc: 4303, section: '1' }]
					},
					{
						value: '6',
						name: 'TCP',
						meaning: 'The payload is a TCP segment.',
						cites: [{ rfc: 8200, section: '8.1' }]
					},
					{
						value: '17',
						name: 'UDP',
						meaning: 'The payload is a UDP datagram.',
						cites: [{ rfc: 8200, section: '8.1' }]
					},
					{
						value: '58',
						name: 'ICMPv6',
						meaning: 'The payload is an ICMPv6 message.',
						cites: [{ rfc: 4443, section: '1' }]
					},
					{
						value: '59',
						name: 'No next header',
						meaning: 'Nothing follows.',
						cites: [{ rfc: 8200, section: '4.7' }]
					}
				]
			},
			{
				title: 'Address types',
				valueLabel: 'Prefix',
				intro: 'The first bits of an address tell what it is for.',
				codes: [
					{
						value: '::/128',
						name: 'Unspecified',
						meaning: 'No address yet. Never a destination.',
						cites: [{ rfc: 4291, section: '2.5.2' }]
					},
					{
						value: '::1/128',
						name: 'Loopback',
						meaning: 'The device itself, like 127.0.0.1 in IPv4.',
						cites: [{ rfc: 4291, section: '2.5.3' }]
					},
					{
						value: 'fe80::/10',
						name: 'Link-local',
						meaning: 'Valid only on one link. Every interface has one.',
						cites: [{ rfc: 4291, section: '2.5.6' }, { rfc: 4291, section: '2.1' }]
					},
					{
						value: 'fc00::/7',
						name: 'Unique local',
						meaning: 'For private networks. In use, it starts with fd and a random number.',
						cites: [{ rfc: 4193, section: '3.1' }, { rfc: 4193, section: '3.2' }]
					},
					{
						value: 'ff00::/8',
						name: 'Multicast',
						meaning: 'A group of devices.',
						cites: [{ rfc: 4291, section: '2.7' }]
					},
					{
						value: '2001:db8::/32',
						name: 'Documentation',
						meaning: 'For examples such as the ones on this site.',
						cites: [{ rfc: 3849, section: '2' }]
					},
					{
						value: 'Others',
						name: 'Global unicast',
						meaning: 'One interface, reachable across networks.',
						cites: [{ rfc: 4291, section: '2.4' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 8200, role: 'Defines IPv6. The current specification.' },
		{ rfc: 1752, role: 'Explains why IPv6 was chosen.' },
		{ rfc: 1883, role: 'The first specification, from December 1995.' },
		{ rfc: 2460, role: 'The second edition, from December 1998.' },
		{ rfc: 2464, role: 'Defines how IPv6 is carried in Ethernet frames.' },
		{ rfc: 2474, role: 'Defines the DSCP bits.' },
		{ rfc: 3168, role: 'Defines the two ECN bits.' },
		{ rfc: 3849, role: 'Reserves 2001:db8::/32 for examples.' },
		{ rfc: 4193, role: 'Defines unique local addresses.' },
		{ rfc: 4291, role: 'Defines addresses and their types.' },
		{ rfc: 4302, role: 'Defines the authentication header.' },
		{ rfc: 4303, role: 'Defines the encrypted payload header.' },
		{ rfc: 4443, role: 'Defines ICMPv6, which reports errors.' },
		{ rfc: 4861, role: 'Defines Neighbor Discovery, which replaces ARP.' },
		{ rfc: 4862, role: 'Defines how a device configures its own address.' },
		{ rfc: 5952, role: 'Sets one standard way to write an address.' },
		{ rfc: 6437, role: 'Defines the flow label.' },
		{ rfc: 8201, role: 'Defines how a host discovers the path MTU.' },
		{ rfc: 9637, role: 'Reserves 3fff::/20 for larger examples.' }
	],
	beej: [
		'ip-addresses-versions-4-and-6',
		'byte-order',
		'structs',
		'ip-addresses-part-deux',
		'jumping-from-ipv4-to-ipv6',
		'inet_ntopman'
	]
};

export default data;
