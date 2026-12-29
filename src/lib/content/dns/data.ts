import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'DNS',
	fullName: 'Domain Name System',
	layer: 'application',
	companion: false,
	summary:
		'Translates names such as www.example.com into addresses, with a database shared by servers all over the world.',
	facts: [
		{ label: 'Carried by', value: 'UDP and TCP, port 53' },
		{ label: 'Header size', value: '12 bytes' },
		{ label: 'Longest name', value: '253 characters' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		{ id: 'lookup', title: 'What your device does' },
		{ id: 'resolver', title: 'What the resolver does' },
		{ id: 'missing', title: 'When the name does not exist' },
		'header',
		{ id: 'names', title: 'Names inside a message' },
		{ id: 'size', title: 'When the reply is too long' },
		{ id: 'security', title: 'Security' },
		'codes'
	],
	headerTitle: 'Message format',
	headerIntro:
		'Each row is 32 bits. Questions and replies use the same format. Pick a field to read what it does.',
	header: [
		{
			id: 'id',
			name: 'ID',
			bits: 16,
			summary: 'Matches a reply to its question.',
			detail:
				'The client picks a random number, and the server copies it into the reply. An attacker who wants to send a false reply first must guess it.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 5452, section: '9.2' }]
		},
		{
			id: 'qr',
			name: 'Query or response',
			short: 'QR',
			bits: 1,
			summary: '0 is a question, 1 is a reply.',
			detail:
				'Both use the same message format, so this bit tells them apart.',
			cites: [{ rfc: 1035, section: '4.1.1' }]
		},
		{
			id: 'opcode',
			name: 'Opcode',
			bits: 4,
			summary: 'The kind of request.',
			detail:
				'Almost always 0, a normal question.',
			cites: [{ rfc: 1035, section: '4.1.1' }]
		},
		{
			id: 'aa',
			name: 'Authoritative answer',
			short: 'AA',
			bits: 1,
			summary: 'The server is responsible for this name.',
			detail:
				'A reply that comes from the cache of a resolver does not have this bit.',
			cites: [{ rfc: 1035, section: '4.1.1' }]
		},
		{
			id: 'tc',
			name: 'Truncated',
			short: 'TC',
			bits: 1,
			summary: 'The reply did not fit.',
			detail:
				'The client should ask again over TCP.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 7766, section: '5' }]
		},
		{
			id: 'rd',
			name: 'Recursion desired',
			short: 'RD',
			bits: 1,
			summary: 'Please find the full answer for me.',
			detail:
				'Your device sets it when it asks its resolver.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 1034, section: '4.3.1' }]
		},
		{
			id: 'ra',
			name: 'Recursion available',
			short: 'RA',
			bits: 1,
			summary: 'This server can find full answers.',
			detail:
				'Set by a resolver. A server that knows only its own names leaves it at 0.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 1034, section: '4.3.1' }]
		},
		{
			id: 'z',
			name: 'Reserved',
			short: 'Z',
			bits: 1,
			summary: 'Must be zero.',
			detail:
				'The last unused bit of the header.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 6895, section: '2' }]
		},
		{
			id: 'ad',
			name: 'Authentic data',
			short: 'AD',
			bits: 1,
			summary: 'The resolver verified the signatures.',
			detail:
				'Part of DNSSEC. It is only as trustworthy as the resolver and the path to it.',
			cites: [{ rfc: 4035, section: '3.2.3' }, { rfc: 4035, section: '4.9.3' }]
		},
		{
			id: 'cd',
			name: 'Checking disabled',
			short: 'CD',
			bits: 1,
			summary: 'Do not verify signatures for me.',
			detail:
				'Part of DNSSEC. For clients that want to do the verification themselves.',
			cites: [{ rfc: 4035, section: '3.2.2' }]
		},
		{
			id: 'rcode',
			name: 'Response code',
			short: 'RCODE',
			bits: 4,
			summary: 'Whether it worked.',
			detail:
				'0 means no error, and 3 means that the name does not exist.',
			cites: [{ rfc: 1035, section: '4.1.1' }]
		},
		{
			id: 'qdcount',
			name: 'Question count',
			bits: 16,
			summary: 'Number of questions.',
			detail:
				'In practice, always 1.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 1035, section: '4.1.2' }]
		},
		{
			id: 'ancount',
			name: 'Answer count',
			bits: 16,
			summary: 'Number of records in the answer.',
			detail:
				'A name with several addresses has several records.',
			cites: [{ rfc: 1035, section: '4.1.1' }]
		},
		{
			id: 'nscount',
			name: 'Authority count',
			bits: 16,
			summary: 'Number of records in the authority section.',
			detail:
				'They name the servers responsible for a part of the tree, or say that a name does not exist.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 1035, section: '4.1' }, { rfc: 2308, section: '3' }]
		},
		{
			id: 'arcount',
			name: 'Additional count',
			bits: 16,
			summary: 'Number of records in the additional section.',
			detail:
				'They hold data the client will probably need next, such as the addresses of the servers just named.',
			cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 1035, section: '4.1' }]
		},
		{
			id: 'question',
			name: 'Question',
			bits: null,
			size: 'Name plus 4 bytes',
			summary: 'The name, the record type and the class.',
			detail:
				'Such as www.example.com, type A, class IN. The class is always IN, for Internet, in normal use.',
			cites: [{ rfc: 1035, section: '4.1.2' }]
		},
		{
			id: 'answer',
			name: 'Answer',
			bits: null,
			size: 'Varies',
			summary: 'The records that answer the question.',
			detail:
				'Each record has a name, a type, a class, a time to live, a length and its data.',
			cites: [{ rfc: 1035, section: '4.1.3' }]
		},
		{
			id: 'authority',
			name: 'Authority',
			bits: null,
			size: 'Varies',
			summary: 'Who is responsible.',
			detail:
				'When a server does not have the answer, it names the servers to ask next here. When a name does not exist, the SOA record of the zone goes here.',
			cites: [{ rfc: 1035, section: '4.1' }, { rfc: 1034, section: '4.3.1' }, { rfc: 2308, section: '3' }]
		},
		{
			id: 'additional',
			name: 'Additional',
			bits: null,
			size: 'Varies',
			summary: 'Extra records.',
			detail:
				'EDNS, the extension that allows larger messages, also travels here.',
			cites: [{ rfc: 1035, section: '4.1' }, { rfc: 6891, section: '6.1.1' }]
		}
	],
	codeSection: {
		title: 'Record types, codes and flags',
		tables: [
			{
				title: 'Record types',
				valueLabel: 'Type',
				intro: 'A name can have records of several types. Each question asks for one.',
				codes: [
					{
						value: '1',
						name: 'A',
						meaning: 'An IPv4 address.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1035, section: '3.4.1' }]
					},
					{
						value: '28',
						name: 'AAAA',
						meaning: 'An IPv6 address.',
						cites: [{ rfc: 3596, section: '2.1' }]
					},
					{
						value: '5',
						name: 'CNAME, alias',
						meaning: 'This name is another name for a different one. Look that one up instead.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1034, section: '3.6.2' }]
					},
					{
						value: '15',
						name: 'MX, mail',
						meaning: 'The servers that receive email for the domain. The lowest number is tried first.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1035, section: '3.3.9' }]
					},
					{
						value: '2',
						name: 'NS, name server',
						meaning: 'A server responsible for this part of the tree.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1035, section: '3.3.11' }]
					},
					{
						value: '6',
						name: 'SOA, start of authority',
						meaning: 'Settings of the zone, such as its version number and how long to remember that a name does not exist.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1035, section: '3.3.13' }, { rfc: 2308, section: '5' }]
					},
					{
						value: '12',
						name: 'PTR, pointer',
						meaning: 'The name that belongs to an address, the opposite of A.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1035, section: '3.5' }]
					},
					{
						value: '16',
						name: 'TXT, text',
						meaning: 'Free text. Often used to prove who owns a domain.',
						cites: [{ rfc: 1035, section: '3.2.2' }, { rfc: 1035, section: '3.3.14' }]
					},
					{
						value: '33',
						name: 'SRV, service',
						meaning: 'The host and port of a service.',
						cites: [{ rfc: 2782 }]
					},
					{
						value: '65',
						name: 'HTTPS, web service',
						meaning: 'How to reach a website, including which versions of HTTP it supports.',
						cites: [{ rfc: 9460, section: '1' }]
					}
				]
			},
			{
				title: 'Response codes',
				valueLabel: 'Code',
				intro: 'The names are the ones that tools such as dig show.',
				codes: [
					{
						value: '0',
						name: 'NOERROR',
						meaning: 'The question was answered. The answer can still be empty, if the name has no record of that type.',
						cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 2308, section: '2.2' }]
					},
					{
						value: '1',
						name: 'FORMERR',
						meaning: 'The server could not understand the question.',
						cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 6895, section: '2.3' }]
					},
					{
						value: '2',
						name: 'SERVFAIL',
						meaning: 'The server could not get an answer. A signature that fails verification also ends here.',
						cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 4035, section: '5.5' }]
					},
					{
						value: '3',
						name: 'NXDOMAIN',
						meaning: 'The name does not exist.',
						cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 2308, section: '2.1' }]
					},
					{
						value: '4',
						name: 'NOTIMP',
						meaning: 'The server does not support this kind of request.',
						cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 6895, section: '2.3' }]
					},
					{
						value: '5',
						name: 'REFUSED',
						meaning: 'The server does not want to answer, for example because it serves only its own network.',
						cites: [{ rfc: 1035, section: '4.1.1' }, { rfc: 6895, section: '2.3' }]
					}
				]
			},
			{
				title: 'Flags',
				valueLabel: 'Value',
				intro: 'The value of each flag in the 16 bits that follow the ID.',
				codes: [
					{
						value: '0x8000',
						name: 'QR, response',
						meaning: 'This message is a reply.',
						cites: [{ rfc: 1035, section: '4.1.1' }]
					},
					{
						value: '0x0400',
						name: 'AA, authoritative',
						meaning: 'The server is responsible for the name.',
						cites: [{ rfc: 1035, section: '4.1.1' }]
					},
					{
						value: '0x0200',
						name: 'TC, truncated',
						meaning: 'The reply did not fit.',
						cites: [{ rfc: 1035, section: '4.1.1' }]
					},
					{
						value: '0x0100',
						name: 'RD, recursion desired',
						meaning: 'The client wants a full answer.',
						cites: [{ rfc: 1035, section: '4.1.1' }]
					},
					{
						value: '0x0080',
						name: 'RA, recursion available',
						meaning: 'The server can find full answers.',
						cites: [{ rfc: 1035, section: '4.1.1' }]
					},
					{
						value: '0x0020',
						name: 'AD, authentic data',
						meaning: 'The signatures were verified.',
						cites: [{ rfc: 6895, section: '2' }, { rfc: 4035, section: '3.2.3' }]
					},
					{
						value: '0x0010',
						name: 'CD, checking disabled',
						meaning: 'The client will verify by itself.',
						cites: [{ rfc: 6895, section: '2' }, { rfc: 4035, section: '3.2.2' }]
					}
				]
			},
			{
				title: 'Ways to reach a server',
				valueLabel: 'Port',
				intro: 'The messages are the same. Only what carries them changes.',
				codes: [
					{
						value: '53, UDP',
						name: 'Classic DNS',
						meaning: 'One datagram each way, not encrypted.',
						cites: [{ rfc: 1035, section: '4.2.1' }]
					},
					{
						value: '53, TCP',
						name: 'DNS over TCP',
						meaning: 'Needed for long replies, and allowed for any question. Not encrypted either.',
						cites: [{ rfc: 1035, section: '4.2.2' }, { rfc: 7766, section: '5' }]
					},
					{
						value: '853, TCP',
						name: 'DNS over TLS (DoT)',
						meaning: 'Encrypted.',
						cites: [{ rfc: 7858, section: '3.1' }]
					},
					{
						value: '443, TCP or UDP',
						name: 'DNS over HTTPS (DoH)',
						meaning: 'Encrypted, and carried by HTTP like a web page.',
						cites: [{ rfc: 8484, section: '1' }, { rfc: 9114, section: '1.2' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 1034, role: 'Explains the names, the servers and the resolvers. Still current.' },
		{ rfc: 1035, role: 'Defines the message format. Still current.' },
		{ rfc: 882, role: 'The first description, from November 1983.' },
		{ rfc: 883, role: 'The first message format, from November 1983.' },
		{ rfc: 2181, role: 'Clarifies aliases and the time to live.' },
		{ rfc: 2308, role: 'Defines how to remember that a name does not exist.' },
		{ rfc: 2782, role: 'Defines the SRV record.' },
		{ rfc: 3596, role: 'Defines the AAAA record.' },
		{ rfc: 4033, role: 'Introduces DNSSEC, the signatures.' },
		{ rfc: 4035, role: 'Defines how DNSSEC changes servers and resolvers.' },
		{ rfc: 5452, role: 'Describes false replies and how to resist them.' },
		{ rfc: 6891, role: 'Defines EDNS, which allows larger messages over UDP.' },
		{ rfc: 6895, role: 'Lists the codes and flags.' },
		{ rfc: 7766, role: 'Requires support for TCP.' },
		{ rfc: 7858, role: 'Defines DNS over TLS.' },
		{ rfc: 8484, role: 'Defines DNS over HTTPS.' },
		{ rfc: 9114, role: 'Defines HTTP/3, which carries DNS over HTTPS on UDP.' },
		{ rfc: 9460, role: 'Defines the HTTPS record.' },
		{ rfc: 9499, role: 'Collects the terms used in DNS.' },
		{ rfc: 9609, role: 'Describes how a resolver finds the root servers.' }
	],
	beej: [
		'getaddrinfoprepare-to-launch',
		'getaddrinfoman',
		'byte-order'
	]
};

export default data;
