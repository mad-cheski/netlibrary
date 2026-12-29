import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'UDP',
	fullName: 'User Datagram Protocol',
	layer: 'transport',
	companion: false,
	summary:
		'Sends a single message from one program to another, with no connection and no promise that it will arrive.',
	facts: [
		{ label: 'IP protocol number', value: '17' },
		{ label: 'Header size', value: '8 bytes' },
		{ label: 'Unit of data', value: 'Datagram' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		'header',
		{ id: 'exchange', title: 'A question and an answer' },
		{ id: 'checksum', title: 'The checksum' },
		{ id: 'loss', title: 'When a datagram is lost' },
		{ id: 'closed', title: 'When nobody is listening' },
		'codes'
	],
	headerTitle: 'Header',
	headerIntro:
		'Each row is 32 bits. This is the whole header, and the data follows it. Pick a field to read what it does.',
	header: [
		{
			id: 'source-port',
			name: 'Source port',
			bits: 16,
			summary: 'The program that sent the datagram.',
			detail:
				'A reply goes to this port. It is optional: a sender that expects no reply can put zero here.',
			cites: [{ rfc: 768, page: 1 }]
		},
		{
			id: 'destination-port',
			name: 'Destination port',
			bits: 16,
			summary: 'The program that should receive it.',
			detail:
				'The host looks for a program that listens on this port. If there is none, it reports “port unreachable” through ICMP.',
			cites: [{ rfc: 768, page: 2 }, { rfc: 1122, section: '4.1.3.1', page: 77 }]
		},
		{
			id: 'length',
			name: 'Length',
			bits: 16,
			summary: 'Length of header plus data, in bytes.',
			detail:
				'The smallest value is 8, a header with no data.',
			cites: [{ rfc: 768, page: 2 }]
		},
		{
			id: 'checksum',
			name: 'Checksum',
			bits: 16,
			summary: 'Detects errors in the header, the data and the IP addresses.',
			detail:
				'With IPv4, zero means that the sender did not calculate it. With IPv6 it is required, because the IPv6 header has no checksum of its own.',
			cites: [{ rfc: 768, page: 2 }, { rfc: 8200, section: '8.1' }]
		}
	],
	codeSection: {
		title: 'Ports',
		tables: [
			{
				title: 'Port ranges',
				valueLabel: 'Ports',
				intro: 'A port is a 16-bit number that stands for one program on a host. TCP uses the same ranges.',
				codes: [
					{
						value: '0 to 1023',
						name: 'System ports',
						meaning: 'For standard services. IANA assigns them. Also called well-known ports.',
						cites: [{ rfc: 6335, section: '6' }]
					},
					{
						value: '1024 to 49151',
						name: 'User ports',
						meaning: 'For other registered services. IANA assigns them on request.',
						cites: [{ rfc: 6335, section: '6' }]
					},
					{
						value: '49152 to 65535',
						name: 'Dynamic ports',
						meaning: 'Never assigned. Free for temporary use, such as the client side of an exchange.',
						cites: [{ rfc: 6335, section: '6' }]
					}
				]
			},
			{
				title: 'Common services over UDP',
				valueLabel: 'Port',
				intro: 'The port on the server side.',
				codes: [
					{
						value: '53',
						name: 'DNS',
						meaning: 'Translates names such as example.com into addresses.',
						cites: [{ rfc: 1035, section: '4.2.1' }]
					},
					{
						value: '67, 68',
						name: 'DHCP',
						meaning: 'Gives devices an IPv4 address. The server uses 67 and the client 68.',
						cites: [{ rfc: 2131, section: '4.1' }]
					},
					{
						value: '123',
						name: 'NTP',
						meaning: 'Keeps clocks in agreement.',
						cites: [{ rfc: 5905, section: '7.2' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 768, role: 'Defines UDP. Never replaced.' },
		{ rfc: 791, role: 'Defines IPv4 and its protocol field.' },
		{ rfc: 894, role: 'Sets how much an Ethernet frame can carry.' },
		{ rfc: 1035, role: 'Assigns port 53 to DNS.' },
		{ rfc: 1122, role: 'Sets what a host must do with UDP.' },
		{ rfc: 2131, role: 'Assigns ports 67 and 68 to DHCP.' },
		{ rfc: 5905, role: 'Assigns port 123 to NTP.' },
		{ rfc: 6335, role: 'Divides the ports into three ranges.' },
		{ rfc: 8085, role: 'Advises programs that use UDP.' },
		{ rfc: 8200, role: 'Makes the checksum mandatory over IPv6.' },
		{ rfc: 9000, role: 'Defines QUIC, which is built on UDP.' }
	],
	beej: [
		'two-types-of-internet-sockets',
		'byte-order',
		'sendtorecv',
		'datagram'
	]
};

export default data;
