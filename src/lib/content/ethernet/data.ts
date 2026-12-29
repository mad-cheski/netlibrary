import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'Ethernet',
	fullName: 'Ethernet II framing',
	layer: 'link',
	companion: false,
	summary:
		'Carries data between devices on the same local network, using a 48-bit MAC address to say which device each frame is for.',
	facts: [
		{ label: 'Address size', value: '48 bits' },
		{ label: 'Header size', value: '14 bytes' },
		{ label: 'Payload for IP', value: '46 to 1500 bytes' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the frame' },
		'header',
		{ id: 'addresses', title: 'Who receives a frame' },
		'codes'
	],
	headerTitle: 'Frame format',
	headerIntro:
		'The frame as software sees it: two addresses, a type, the payload and a trailing check. Pick a field to read what it does.',
	header: [
		{
			id: 'destination',
			name: 'Destination MAC address',
			short: 'Destination',
			bits: 48,
			summary: 'The device on this network that should receive the frame.',
			detail:
				'It comes first, so a receiver can decide early whether the frame is for it. All ones (FF-FF-FF-FF-FF-FF) is the broadcast address, which every device on the network accepts.',
			cites: [{ rfc: 9542, section: '3' }, { rfc: 894, page: 2 }]
		},
		{
			id: 'source',
			name: 'Source MAC address',
			short: 'Source',
			bits: 48,
			summary: 'The device that put this frame on the network.',
			detail:
				'This is the last device that sent the frame, not necessarily the one that created the data inside. When a router forwards an IP packet, it builds a new frame with its own address here.',
			cites: [{ rfc: 9542, section: '3' }]
		},
		{
			id: 'ethertype',
			name: 'EtherType',
			bits: 16,
			summary: 'Which protocol the payload belongs to.',
			detail:
				'A value of 0x0600 or more names a protocol: 0x0800 means IPv4. A smaller value (up to 1500) is the payload length instead, as used by IEEE 802.3 framing, so one field tells the two formats apart.',
			cites: [
				{ rfc: 9542, section: '3' },
				{ rfc: 1122, section: '2.3.3', page: 25 }
			]
		},
		{
			id: 'payload',
			name: 'Payload',
			bits: null,
			size: '46 to 1500 bytes',
			summary: 'The packet being carried, such as an IPv4 datagram.',
			detail:
				'If the packet is shorter than 46 bytes, the sender pads it with zeros. The padding is not part of the packet, so IPv4 relies on its own Total Length field to know where the data ends.',
			cites: [{ rfc: 894, page: 1 }]
		},
		{
			id: 'fcs',
			name: 'Frame check sequence',
			short: 'FCS',
			bits: 32,
			summary: 'Detects frames damaged on the wire.',
			detail:
				'A CRC-32 calculated over the whole frame. The receiver repeats the calculation and drops the frame if the result differs. This field is defined by IEEE 802.3, not by an RFC, and network hardware usually removes it before software sees the frame.',
			cites: [{ rfc: 1042, page: 7 }]
		}
	],
	codeSection: {
		title: 'EtherTypes and address flags',
		tables: [
			{
				title: 'Flag bits in the first byte of a MAC address',
				valueLabel: 'Bit',
				intro:
					'The two lowest bits of the first byte have a special meaning. In 02-00-00-00-00-01, for example, the first byte is 00000010: a unicast, locally chosen address.',
				codes: [
					{
						value: '0x01',
						name: 'Group (multicast) bit',
						meaning: '0: the address is one device. 1: it is a group, either multicast or broadcast.',
						cites: [{ rfc: 9542, section: '2.1.1' }]
					},
					{
						value: '0x02',
						name: 'Universal/local bit',
						meaning:
							'0: a global address, from a prefix assigned by the IEEE. 1: a local address, chosen by whoever runs the network.',
						cites: [{ rfc: 9542, section: '2.1.1' }]
					}
				]
			},
			{
				title: 'Common EtherTypes',
				valueLabel: 'Value',
				intro:
					'The IEEE Registration Authority assigns these numbers. The ones below are defined or described in RFCs.',
				codes: [
					{
						value: '0x0800',
						name: 'IPv4',
						meaning: 'The payload is an IPv4 datagram.',
						cites: [{ rfc: 894, page: 1 }]
					},
					{
						value: '0x0806',
						name: 'ARP',
						meaning: 'The payload is an ARP request or reply. The RFC prints it in decimal, as 2054.',
						cites: [{ rfc: 1042, page: 5 }]
					},
					{
						value: '0x86DD',
						name: 'IPv6',
						meaning: 'The payload is an IPv6 packet.',
						cites: [{ rfc: 2464, section: '3' }]
					},
					{
						value: '0x88B5, 0x88B6',
						name: 'Local experimental',
						meaning: 'Free to use for experiments inside a local network.',
						cites: [{ rfc: 9542, section: '3' }]
					},
					{
						value: '0x88B7',
						name: 'OUI extended',
						meaning:
							'The payload starts with an organization identifier followed by a protocol number chosen by that organization.',
						cites: [{ rfc: 9542, section: '3' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 894, role: 'Defines how IPv4 is carried in Ethernet frames.' },
		{ rfc: 895, role: 'Covers the earlier 3 Mbit/s Experimental Ethernet.' },
		{ rfc: 1042, role: 'Defines how IPv4 and ARP are carried in IEEE 802 frames.' },
		{ rfc: 1122, role: 'Says which framing a host must support.' },
		{ rfc: 2464, role: 'Defines how IPv6 is carried in Ethernet frames.' },
		{ rfc: 9542, role: 'Summarizes MAC addresses and EtherTypes as the IETF uses them.' }
	],
	otherStandards: [
		{
			name: 'IEEE 802.3',
			note: 'The standard for Ethernet itself, including cabling, signalling and the frame check sequence. The RFCs only describe how IP uses it.'
		}
	],
	beej: [
		'lowlevel',
		'byte-order'
	]
};

export default data;
