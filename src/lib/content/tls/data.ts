import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'TLS',
	fullName: 'Transport Layer Security',
	layer: 'application',
	companion: true,
	summary:
		'Encrypts a connection, detects any change to the data and proves that the server is who it claims to be. It is the S in HTTPS.',
	facts: [
		{ label: 'Carried by', value: 'TCP' },
		{ label: 'Current version', value: '1.3' },
		{ label: 'Record header', value: '5 bytes' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		{ id: 'secret', title: 'A secret that is never sent' },
		{ id: 'handshake', title: 'The handshake' },
		{ id: 'certificate', title: 'Why you can trust the certificate' },
		{ id: 'site-name', title: 'Finding the name of the site' },
		{ id: 'resuming', title: 'Coming back' },
		{ id: 'closing', title: 'Closing' },
		'header',
		'codes'
	],
	headerTitle: 'Record format',
	headerIntro:
		'Each row is 32 bits. TLS sends everything in records. Only the first 5 bytes can be read by others once the encryption starts. Pick a field to read what it does.',
	header: [
		{
			id: 'type',
			name: 'Content type',
			short: 'Type',
			bits: 8,
			summary: 'What the record carries.',
			detail:
				'Encrypted records always say 23. The real type is hidden inside, so others cannot tell a handshake message from data.',
			cites: [{ rfc: 9846, section: '5.1' }, { rfc: 9846, section: '5.2' }]
		},
		{
			id: 'version',
			name: 'Legacy version',
			bits: 16,
			summary: 'Almost always 0x0303. Ignored.',
			detail:
				'It used to be the version of TLS. Too many devices in the middle of the network break when it changes, so TLS 1.3 keeps the number of TLS 1.2 and gives the real version elsewhere. The first message may also say 0x0301.',
			cites: [{ rfc: 9846, section: '5.1' }, { rfc: 9846, section: 'E.4' }]
		},
		{
			id: 'length',
			name: 'Length',
			bits: 16,
			summary: 'Number of bytes that follow.',
			detail:
				'At most 16,384 bytes of content, plus up to 256 for the encryption.',
			cites: [{ rfc: 9846, section: '5.1' }, { rfc: 9846, section: '5.2' }]
		},
		{
			id: 'content',
			name: 'Content',
			bits: null,
			size: 'Up to 16,384 bytes',
			summary: 'The data or the message, encrypted.',
			detail:
				'Everything from here on is encrypted. The first messages of the handshake are the exception, because there is no key yet.',
			cites: [{ rfc: 9846, section: '5.2' }]
		},
		{
			id: 'inner-type',
			name: 'Inner type',
			bits: null,
			size: '1 byte',
			summary: 'What the record really carries.',
			detail:
				'The same values as the first field, but encrypted.',
			cites: [{ rfc: 9846, section: '5.2' }]
		},
		{
			id: 'padding',
			name: 'Padding',
			bits: null,
			size: 'Usually none',
			summary: 'Zeros that hide the real size.',
			detail:
				'Optional. The length of a message can reveal a lot, even when its content cannot be read.',
			cites: [{ rfc: 9846, section: '5.4' }, { rfc: 9846, section: 'F.3' }]
		},
		{
			id: 'tag',
			name: 'Authentication tag',
			bits: null,
			size: '16 bytes',
			summary: 'Proves that nothing was changed.',
			detail:
				'Calculated with the key over the header and the content. If one bit is different, the receiver ends the connection.',
			cites: [{ rfc: 9846, section: '5.2' }, { rfc: 5116, section: '5.1' }]
		}
	],
	codeSection: {
		title: 'Message types, extensions and alerts',
		tables: [
			{
				title: 'Content types',
				valueLabel: 'Value',
				intro: 'The first byte of a record.',
				codes: [
					{
						value: '20',
						name: 'Change cipher spec',
						deprecated: true,
						meaning: 'Left over from older versions. TLS 1.3 sends it only to look familiar to devices in the middle.',
						cites: [{ rfc: 9846, section: '5' }, { rfc: 9846, section: 'E.4' }]
					},
					{
						value: '21',
						name: 'Alert',
						meaning: 'An error, or the end of the connection.',
						cites: [{ rfc: 9846, section: '6' }]
					},
					{
						value: '22',
						name: 'Handshake',
						meaning: 'The messages that set up the connection.',
						cites: [{ rfc: 9846, section: '4' }]
					},
					{
						value: '23',
						name: 'Application data',
						meaning: 'The data of the program. Also what every encrypted record claims to be.',
						cites: [{ rfc: 9846, section: '5.1' }, { rfc: 9846, section: '5.2' }]
					}
				]
			},
			{
				title: 'Handshake messages',
				valueLabel: 'Type',
				intro: 'In the order they appear in a connection.',
				codes: [
					{
						value: '1',
						name: 'ClientHello',
						meaning: 'What the client supports, its key share and the name of the server.',
						cites: [{ rfc: 9846, section: '4.2.2' }]
					},
					{
						value: '2',
						name: 'ServerHello',
						meaning: 'What the server chose, and its key share. Everything after it is encrypted.',
						cites: [{ rfc: 9846, section: '4.2.3' }, { rfc: 9846, section: '2' }]
					},
					{
						value: '8',
						name: 'EncryptedExtensions',
						meaning: 'Answers of the server that do not need to be visible.',
						cites: [{ rfc: 9846, section: '4.4.1' }]
					},
					{
						value: '13',
						name: 'CertificateRequest',
						meaning: 'Asks the client for a certificate too. Rare on the web, common between servers.',
						cites: [{ rfc: 9846, section: '4.4.2' }]
					},
					{
						value: '11',
						name: 'Certificate',
						meaning: 'The certificate of the server and the ones that vouch for it.',
						cites: [{ rfc: 9846, section: '4.5.1' }]
					},
					{
						value: '15',
						name: 'CertificateVerify',
						meaning: 'A signature that proves the sender has the private key of the certificate.',
						cites: [{ rfc: 9846, section: '4.5.2' }]
					},
					{
						value: '20',
						name: 'Finished',
						meaning: 'A check over all the messages so far. Shows that nobody changed them.',
						cites: [{ rfc: 9846, section: '4.5.3' }]
					},
					{
						value: '4',
						name: 'NewSessionTicket',
						meaning: 'Lets the client come back later with a shorter handshake.',
						cites: [{ rfc: 9846, section: '4.7.1' }]
					},
					{
						value: '24',
						name: 'KeyUpdate',
						meaning: 'From now on the sender uses a new key.',
						cites: [{ rfc: 9846, section: '4.7.3' }]
					}
				]
			},
			{
				title: 'Common extensions',
				valueLabel: 'Value',
				intro: 'Most of a hello message is extensions. A server ignores the ones it does not know, which is how new features are added.',
				codes: [
					{
						value: '0',
						name: 'Server name',
						meaning: 'The site the client wants. Known as SNI. One address can host many sites, and each has its own certificate.',
						cites: [{ rfc: 6066, section: '3' }]
					},
					{
						value: '10',
						name: 'Supported groups',
						meaning: 'Which kinds of key share the client can use.',
						cites: [{ rfc: 9846, section: '4.3.7' }]
					},
					{
						value: '13',
						name: 'Signature algorithms',
						meaning: 'Which signatures the sender can verify.',
						cites: [{ rfc: 9846, section: '4.3.3' }]
					},
					{
						value: '16',
						name: 'Application protocol',
						meaning: 'What will run inside, such as h2 for HTTP/2. Known as ALPN.',
						cites: [{ rfc: 7301, section: '3.1' }]
					},
					{
						value: '41',
						name: 'Pre-shared key',
						meaning: 'The ticket of an earlier connection.',
						cites: [{ rfc: 9846, section: '4.3.11' }]
					},
					{
						value: '42',
						name: 'Early data',
						meaning: 'The client is sending data together with its first message.',
						cites: [{ rfc: 9846, section: '4.3.10' }]
					},
					{
						value: '43',
						name: 'Supported versions',
						meaning: 'The real version numbers. 0x0304 is TLS 1.3.',
						cites: [{ rfc: 9846, section: '4.3.1' }]
					},
					{
						value: '51',
						name: 'Key share',
						meaning: 'The public half of the key exchange.',
						cites: [{ rfc: 9846, section: '4.3.8' }]
					},
					{
						value: '65037',
						name: 'Encrypted ClientHello',
						meaning: 'Hides the name of the server and other sensitive parts of the first message. Known as ECH.',
						cites: [{ rfc: 9849, section: '1' }, { rfc: 9846, section: '4.3' }]
					}
				]
			},
			{
				title: 'Cipher suites',
				valueLabel: 'Value',
				intro: 'TLS 1.3 has only five. These three are the ones a program must or should support.',
				codes: [
					{
						value: '0x1301',
						name: 'AES-128-GCM',
						meaning: 'Every implementation must have it.',
						cites: [{ rfc: 9846, section: '9.1' }, { rfc: 9846, section: 'B.4' }]
					},
					{
						value: '0x1302',
						name: 'AES-256-GCM',
						meaning: 'The same with a longer key.',
						cites: [{ rfc: 9846, section: '9.1' }, { rfc: 9846, section: 'B.4' }]
					},
					{
						value: '0x1303',
						name: 'ChaCha20-Poly1305',
						meaning: 'Fast on devices without special instructions for AES.',
						cites: [{ rfc: 9846, section: '9.1' }, { rfc: 9846, section: 'B.4' }]
					}
				]
			},
			{
				title: 'Common alerts',
				valueLabel: 'Code',
				intro: 'What the error messages of your program come from.',
				codes: [
					{
						value: '0',
						name: 'close_notify',
						meaning: 'Not an error: no more data will come. Without it, the data may have been cut.',
						cites: [{ rfc: 9846, section: '6.1' }]
					},
					{
						value: '10',
						name: 'unexpected_message',
						meaning: 'A message arrived at the wrong moment.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '20',
						name: 'bad_record_mac',
						meaning: 'The record could not be decrypted, or was changed.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '40',
						name: 'handshake_failure',
						meaning: 'Nothing in common: the two sides support different algorithms.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '42',
						name: 'bad_certificate',
						meaning: 'The certificate is damaged or its signature is wrong.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '45',
						name: 'certificate_expired',
						meaning: 'The certificate is out of date, or not valid yet. Check the clock too.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '48',
						name: 'unknown_ca',
						meaning: 'No trusted root vouches for the certificate.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '70',
						name: 'protocol_version',
						meaning: 'The other side does not accept this version of TLS.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '112',
						name: 'unrecognized_name',
						meaning: 'The server does not have the site that was asked for.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '116',
						name: 'certificate_required',
						meaning: 'The server wants a certificate from the client.',
						cites: [{ rfc: 9846, section: '6.2' }]
					},
					{
						value: '120',
						name: 'no_application_protocol',
						meaning: 'The server speaks none of the protocols that the client offered.',
						cites: [{ rfc: 9846, section: '6.2' }]
					}
				]
			},
			{
				title: 'Versions',
				valueLabel: 'Value',
				intro: 'Two versions are in use. The others are forbidden.',
				codes: [
					{
						value: '0x0300',
						name: 'SSL 3.0',
						deprecated: true,
						meaning: 'Forbidden since June 2015.',
						cites: [{ rfc: 7568, section: '3' }]
					},
					{
						value: '0x0301',
						name: 'TLS 1.0',
						deprecated: true,
						meaning: 'Forbidden since March 2021.',
						cites: [{ rfc: 8996, section: '4' }]
					},
					{
						value: '0x0302',
						name: 'TLS 1.1',
						deprecated: true,
						meaning: 'Forbidden since March 2021.',
						cites: [{ rfc: 8996, section: '5' }]
					},
					{
						value: '0x0303',
						name: 'TLS 1.2',
						meaning: 'Still in use. Some of its older key exchanges were forbidden in July 2026.',
						cites: [{ rfc: 5246, section: '1' }, { rfc: 10015, section: '3' }, { rfc: 10015, section: '4' }]
					},
					{
						value: '0x0304',
						name: 'TLS 1.3',
						meaning: 'The current one.',
						cites: [{ rfc: 9846, section: '5.1' }, { rfc: 9846, section: '1' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 9846, role: 'Defines TLS 1.3. The current specification.' },
		{ rfc: 8446, role: 'The first edition of TLS 1.3, from August 2018.' },
		{ rfc: 894, role: 'Sets how much an Ethernet frame can carry.' },
		{ rfc: 2246, role: 'Defined TLS 1.0, based on SSL 3.0.' },
		{ rfc: 4346, role: 'Defined TLS 1.1.' },
		{ rfc: 5116, role: 'Defines the kind of encryption that TLS 1.3 uses.' },
		{ rfc: 5246, role: 'Defined TLS 1.2, which is still in use.' },
		{ rfc: 5280, role: 'Defines certificates and how to verify them.' },
		{ rfc: 6066, role: 'Defines the server name extension.' },
		{ rfc: 6101, role: 'Describes SSL 3.0, for the record.' },
		{ rfc: 7301, role: 'Defines how to choose the protocol that runs inside.' },
		{ rfc: 7568, role: 'Forbids SSL 3.0.' },
		{ rfc: 8996, role: 'Forbids TLS 1.0 and 1.1.' },
		{ rfc: 9001, role: 'Defines how QUIC uses TLS.' },
		{ rfc: 9525, role: 'Explains how to compare the name in a certificate.' },
		{ rfc: 9849, role: 'Hides the name of the site in the first message.' },
		{ rfc: 10015, role: 'Forbids some older key exchanges of TLS 1.2.' }
	],
	beej: [
		'a-simple-stream-client',
		'sonofdataencap'
	]
};

export default data;
