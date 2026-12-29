import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'IPv4',
	fullName: 'Internet Protocol, version 4',
	layer: 'internet',
	companion: false,
	summary:
		'Moves packets from one network to another until they reach their destination, with no promise that they will arrive.',
	facts: [
		{ label: 'Address size', value: '32 bits' },
		{ label: 'Header size', value: '20 to 60 bytes' },
		{ label: 'Largest packet', value: '65,535 bytes' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the frame' },
		'header',
		{ id: 'addresses', title: 'Addresses and prefixes' },
		{ id: 'routing', title: 'From one network to another' },
		{ id: 'fragmentation', title: 'Splitting a large packet' },
		'codes'
	],
	headerTitle: 'Header',
	headerIntro:
		'Each row is 32 bits. The first five rows are always present. Pick a field to read what it does.',
	header: [
		{
			id: 'version',
			name: 'Version',
			short: 'Ver',
			bits: 4,
			summary: 'Format of the header. Always 4.',
			detail: 'It is the first thing a receiver reads, because it decides how to read everything after it.',
			cites: [{ rfc: 791, section: '3.1' }]
		},
		{
			id: 'ihl',
			name: 'Internet header length',
			short: 'IHL',
			bits: 4,
			summary: 'Header length, counted in 32-bit words.',
			detail:
				'It shows where the data begins. The smallest valid value is 5, which means 20 bytes. The largest is 15, which means 60 bytes and leaves room for 40 bytes of options.',
			cites: [{ rfc: 791, section: '3.1' }]
		},
		{
			id: 'dscp',
			name: 'Differentiated services code point',
			short: 'DSCP',
			bits: 6,
			summary: 'How routers should prioritize the packet.',
			detail:
				'Each value selects a forwarding behavior at every router. RFC 791 originally called this byte Type of Service. It was redefined in 1998, so older books describe it differently.',
			cites: [{ rfc: 2474, section: '3' }, { rfc: 791, section: '3.1' }]
		},
		{
			id: 'ecn',
			name: 'Explicit congestion notification',
			short: 'ECN',
			bits: 2,
			summary: 'Lets a router signal congestion without dropping the packet.',
			detail:
				'The sender marks the packet as ECN-capable, and a congested router can change the mark to 11 (congestion experienced) instead of discarding it.',
			cites: [{ rfc: 3168, section: '5' }]
		},
		{
			id: 'total-length',
			name: 'Total length',
			bits: 16,
			summary: 'Length of header plus data, in bytes.',
			detail:
				'16 bits allow packets of up to 65,535 bytes. Every host must accept at least 576 bytes, whether the packet arrives whole or in fragments.',
			cites: [{ rfc: 791, section: '3.1' }]
		},
		{
			id: 'identification',
			name: 'Identification',
			bits: 16,
			summary: 'Groups the fragments of one packet.',
			detail:
				'All fragments of a packet carry the same value, so the receiver knows which pieces belong together. In a packet that is not a fragment and cannot be fragmented, the field has no meaning.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 6864, section: '4' }]
		},
		{
			id: 'reserved',
			name: 'Reserved flag',
			short: 'Res',
			bits: 1,
			summary: 'Must be zero.',
			detail: 'The first of the three flag bits. RFC 791 reserves it and requires it to be zero.',
			cites: [{ rfc: 791, section: '3.1' }]
		},
		{
			id: 'df',
			name: 'Don’t fragment',
			short: 'DF',
			bits: 1,
			summary: 'Forbids routers from splitting the packet.',
			detail:
				'If a packet with this flag is too large for the next link, the router discards it and reports back with an ICMP message. Hosts use that to discover the largest size a path supports.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 1191, section: '4' }]
		},
		{
			id: 'mf',
			name: 'More fragments',
			short: 'MF',
			bits: 1,
			summary: 'More pieces of this packet follow.',
			detail:
				'Set on every fragment except the last. A packet that was never fragmented has both this flag and the fragment offset at zero.',
			cites: [{ rfc: 791, section: '3.1' }]
		},
		{
			id: 'fragment-offset',
			name: 'Fragment offset',
			bits: 13,
			summary: 'Where this fragment’s data belongs, in units of 8 bytes.',
			detail:
				'Multiply the value by 8 to get the byte position. An offset of 185 means the data starts at byte 1480 of the original.',
			cites: [{ rfc: 791, section: '3.1' }]
		},
		{
			id: 'ttl',
			name: 'Time to live',
			short: 'TTL',
			bits: 8,
			summary: 'How many more routers may forward the packet.',
			detail:
				'Every router lowers it by at least one and discards the packet when it reaches zero, so a routing loop cannot keep a packet alive forever. The original unit was seconds. In practice it counts hops.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 1812, section: '5.3.1' }]
		},
		{
			id: 'protocol',
			name: 'Protocol',
			bits: 8,
			summary: 'Which protocol the data belongs to.',
			detail:
				'It does the job EtherType does in an Ethernet frame. 1 is ICMP, 6 is TCP and 17 is UDP.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 790, page: 6 }]
		},
		{
			id: 'checksum',
			name: 'Header checksum',
			bits: 16,
			summary: 'Detects errors in the header, not in the data.',
			detail:
				'Each router verifies it, then calculates it again, because forwarding changes the time to live. A packet whose checksum fails is discarded at once.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 791, section: '1.4' }]
		},
		{
			id: 'source',
			name: 'Source address',
			bits: 32,
			summary: 'The IPv4 address of the sender.',
			detail:
				'Routers normally forward it unchanged, unlike the source MAC address, which is new on every link. It is where replies and ICMP errors are sent.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 792, page: 4 }]
		},
		{
			id: 'destination',
			name: 'Destination address',
			bits: 32,
			summary: 'The IPv4 address the packet is going to.',
			detail:
				'Each router looks this address up in its routing table and picks the most specific matching route to choose the next hop.',
			cites: [{ rfc: 791, section: '3.1' }, { rfc: 1812, section: '5.2.4.3' }]
		},
		{
			id: 'options',
			name: 'Options and padding',
			bits: null,
			size: '0 to 40 bytes',
			summary: 'Rarely needed extras, such as recording the route.',
			detail:
				'Present only when the header length is above 5. Zeros pad the options so the header ends on a 32-bit boundary.',
			cites: [{ rfc: 791, section: '3.1' }]
		}
	],
	codeSection: {
		title: 'Flags',
		tables: [
			{
				title: 'The three flag bits',
				valueLabel: 'Bit',
				intro: 'These bits sit just before the fragment offset and control how a packet is split.',
				codes: [
					{
						value: '0',
						name: 'Reserved',
						meaning: 'Must be zero.',
						cites: [{ rfc: 791, section: '3.1' }]
					},
					{
						value: '1',
						name: 'DF, don’t fragment',
						meaning: '0: routers may fragment the packet. 1: they must not.',
						cites: [{ rfc: 791, section: '3.1' }]
					},
					{
						value: '2',
						name: 'MF, more fragments',
						meaning: '0: this is the last fragment, or the only one. 1: more fragments follow.',
						cites: [{ rfc: 791, section: '3.1' }]
					}
				]
			},
			{
				title: 'ECN values',
				valueLabel: 'Bits',
				intro: 'The two ECN bits form one of four marks.',
				codes: [
					{
						value: '00',
						name: 'Not-ECT',
						meaning: 'The sender does not use ECN.',
						cites: [{ rfc: 3168, section: '5' }]
					},
					{
						value: '01',
						name: 'ECT(1)',
						meaning: 'The sender supports ECN.',
						cites: [{ rfc: 3168, section: '5' }]
					},
					{
						value: '10',
						name: 'ECT(0)',
						meaning: 'The sender supports ECN.',
						cites: [{ rfc: 3168, section: '5' }]
					},
					{
						value: '11',
						name: 'CE',
						meaning: 'A router on the path was congested.',
						cites: [{ rfc: 3168, section: '5' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 791, role: 'Defines IPv4. Still the base specification.' },
		{ rfc: 760, role: 'The previous edition, from January 1980.' },
		{ rfc: 790, role: 'Lists the protocol numbers assigned in 1981.' },
		{ rfc: 792, role: 'Defines ICMP, which reports IPv4 errors.' },
		{ rfc: 894, role: 'Sets the IPv4 packet size limit on Ethernet.' },
		{ rfc: 1122, role: 'Sets what a host must do, including reassembly.' },
		{ rfc: 1191, role: 'Defines how a host discovers the path MTU.' },
		{ rfc: 1812, role: 'Sets what a router must do.' },
		{ rfc: 2474, role: 'Redefines the Type of Service byte as DSCP.' },
		{ rfc: 3168, role: 'Defines the two ECN bits.' },
		{ rfc: 4632, role: 'Replaces address classes with prefixes (CIDR).' },
		{ rfc: 5737, role: 'Reserves the example addresses used on this site.' },
		{ rfc: 6864, role: 'Updates the meaning of the identification field.' }
	],
	beej: [
		'ip-addresses-versions-4-and-6',
		'subnets',
		'byte-order',
		'structs',
		'ip-addresses-part-deux'
	]
};

export default data;
