import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'HTTP',
	fullName: 'Hypertext Transfer Protocol',
	layer: 'application',
	companion: false,
	summary:
		'Asks a server for something and gets an answer: a page, an image, the reply of an API. The protocol of the web.',
	facts: [
		{ label: 'Carried by', value: 'TLS and TCP, or QUIC' },
		{ label: 'Default ports', value: '80, and 443 for HTTPS' },
		{ label: 'Current versions', value: '1.1, 2 and 3' }
	],
	outline: [
		{ id: 'packet', title: 'Inside the packet' },
		{ id: 'messages', title: 'A request and its answer' },
		{ id: 'ending', title: 'Where a message ends' },
		{ id: 'connection', title: 'Before the first byte' },
		{ id: 'caching', title: 'Asking again' },
		{ id: 'parallel', title: 'Many files at once' },
		'header',
		{ id: 'security', title: 'Security' },
		'codes'
	],
	headerTitle: 'HTTP/2 frame format',
	headerIntro:
		'HTTP/1.1 has no fields of a fixed size, because its messages are lines of text. HTTP/2 puts the same content into binary frames, and each one starts with these 9 bytes. Each row is 32 bits. Pick a field to read what it does.',
	header: [
		{
			id: 'length',
			name: 'Length',
			bits: 24,
			summary: 'Bytes of payload.',
			detail:
				'The 9 bytes of this header do not count. At most 16,384, unless the receiver allows more.',
			cites: [{ rfc: 9113, section: '4.1' }, { rfc: 9113, section: '4.2' }]
		},
		{
			id: 'type',
			name: 'Type',
			bits: 8,
			summary: 'What the frame carries.',
			detail:
				'Headers, data or control messages. Unknown types are ignored.',
			cites: [{ rfc: 9113, section: '4.1' }, { rfc: 9113, section: '6' }]
		},
		{
			id: 'flags',
			name: 'Flags',
			bits: 8,
			summary: 'Options that depend on the type.',
			detail:
				'For example, 0x01 in a DATA or HEADERS frame says that this side has finished sending.',
			cites: [{ rfc: 9113, section: '4.1' }, { rfc: 9113, section: '6.1' }, { rfc: 9113, section: '6.2' }]
		},
		{
			id: 'reserved',
			name: 'Reserved',
			short: 'R',
			bits: 1,
			summary: 'Must be zero.',
			detail:
				'Ignored when received.',
			cites: [{ rfc: 9113, section: '4.1' }]
		},
		{
			id: 'stream',
			name: 'Stream identifier',
			bits: 31,
			summary: 'Which request the frame belongs to.',
			detail:
				'This number is what lets many requests share one connection. Streams opened by the client have odd numbers. Zero is for the connection itself.',
			cites: [{ rfc: 9113, section: '4.1' }, { rfc: 9113, section: '5.1.1' }]
		},
		{
			id: 'payload',
			name: 'Payload',
			bits: null,
			size: 'Up to 16,384 bytes',
			summary: 'The content of the frame.',
			detail:
				'Its format depends on the type.',
			cites: [{ rfc: 9113, section: '4.1' }]
		}
	],
	codeSection: {
		title: 'Methods, status codes and headers',
		tables: [
			{
				title: 'Methods',
				valueLabel: 'Effect',
				intro: 'The first word of a request. “Safe” ones only read. “Repeatable” ones change something, but sending the request twice has the same effect as once. The RFC calls that idempotent.',
				codes: [
					{
						value: 'Safe',
						name: 'GET',
						meaning: 'Give me this. By far the most common.',
						cites: [{ rfc: 9110, section: '9.3.1' }, { rfc: 9110, section: '9.2.1' }]
					},
					{
						value: 'Safe',
						name: 'HEAD',
						meaning: 'The same as GET, but send only the headers.',
						cites: [{ rfc: 9110, section: '9.3.2' }, { rfc: 9110, section: '9.2.1' }]
					},
					{
						value: 'Safe',
						name: 'OPTIONS',
						meaning: 'What can I do with this?',
						cites: [{ rfc: 9110, section: '9.3.7' }, { rfc: 9110, section: '9.2.1' }]
					},
					{
						value: 'Repeatable',
						name: 'PUT',
						meaning: 'Store this here, in place of what was there.',
						cites: [{ rfc: 9110, section: '9.3.4' }, { rfc: 9110, section: '9.2.2' }]
					},
					{
						value: 'Repeatable',
						name: 'DELETE',
						meaning: 'Remove this.',
						cites: [{ rfc: 9110, section: '9.3.5' }, { rfc: 9110, section: '9.2.2' }]
					},
					{
						value: 'Not repeatable',
						name: 'POST',
						meaning: 'Process this: a form, an order, a message. Sent twice, it can mean two orders.',
						cites: [{ rfc: 9110, section: '9.3.3' }, { rfc: 9110, section: '9.2.2' }]
					},
					{
						value: 'Not repeatable',
						name: 'PATCH',
						meaning: 'Change only these parts.',
						cites: [{ rfc: 5789, section: '2' }]
					},
					{
						value: 'Not repeatable',
						name: 'CONNECT',
						meaning: 'Open a tunnel to this server. Used with proxies, so that HTTPS can pass through.',
						cites: [{ rfc: 9110, section: '9.3.6' }, { rfc: 9110, section: '9.2.2' }]
					}
				]
			},
			{
				title: 'Status codes',
				valueLabel: 'Code',
				intro: 'The first digit is what matters: 2 worked, 3 look elsewhere, 4 the request is wrong, 5 the server failed. A program that does not know a code treats it like the x00 of its class.',
				codes: [
					{
						value: '101',
						name: 'Switching Protocols',
						meaning: 'From here on, this connection speaks another protocol, such as WebSocket. Only in HTTP/1.1.',
						cites: [{ rfc: 9110, section: '15.2.2' }, { rfc: 9113, section: '8.6' }]
					},
					{
						value: '200',
						name: 'OK',
						meaning: 'It worked. The content follows.',
						cites: [{ rfc: 9110, section: '15.3.1' }]
					},
					{
						value: '201',
						name: 'Created',
						meaning: 'Something new exists now.',
						cites: [{ rfc: 9110, section: '15.3.2' }]
					},
					{
						value: '204',
						name: 'No Content',
						meaning: 'It worked, and there is nothing to send back.',
						cites: [{ rfc: 9110, section: '15.3.5' }]
					},
					{
						value: '206',
						name: 'Partial Content',
						meaning: 'Here is the part you asked for. Used to resume downloads.',
						cites: [{ rfc: 9110, section: '15.3.7' }]
					},
					{
						value: '301',
						name: 'Moved Permanently',
						meaning: 'It has a new address, for good. Browsers may turn a POST into a GET.',
						cites: [{ rfc: 9110, section: '15.4.2' }]
					},
					{
						value: '302',
						name: 'Found',
						meaning: 'For now it is at another address. Browsers may turn a POST into a GET.',
						cites: [{ rfc: 9110, section: '15.4.3' }]
					},
					{
						value: '304',
						name: 'Not Modified',
						meaning: 'Your copy is still good.',
						cites: [{ rfc: 9110, section: '15.4.5' }]
					},
					{
						value: '307',
						name: 'Temporary Redirect',
						meaning: 'Like 302, but the method must stay the same.',
						cites: [{ rfc: 9110, section: '15.4.8' }]
					},
					{
						value: '308',
						name: 'Permanent Redirect',
						meaning: 'Like 301, but the method must stay the same.',
						cites: [{ rfc: 9110, section: '15.4.9' }]
					},
					{
						value: '400',
						name: 'Bad Request',
						meaning: 'The server could not understand the request.',
						cites: [{ rfc: 9110, section: '15.5.1' }]
					},
					{
						value: '401',
						name: 'Unauthorized',
						meaning: 'Log in first. In spite of the name, it is about who you are.',
						cites: [{ rfc: 9110, section: '15.5.2' }]
					},
					{
						value: '403',
						name: 'Forbidden',
						meaning: 'The server understood, and refuses.',
						cites: [{ rfc: 9110, section: '15.5.4' }]
					},
					{
						value: '404',
						name: 'Not Found',
						meaning: 'There is nothing here, or the server does not want to say.',
						cites: [{ rfc: 9110, section: '15.5.5' }]
					},
					{
						value: '405',
						name: 'Method Not Allowed',
						meaning: 'It exists, but not for this method.',
						cites: [{ rfc: 9110, section: '15.5.6' }]
					},
					{
						value: '429',
						name: 'Too Many Requests',
						meaning: 'Slow down.',
						cites: [{ rfc: 6585, section: '4' }]
					},
					{
						value: '500',
						name: 'Internal Server Error',
						meaning: 'The program on the server failed.',
						cites: [{ rfc: 9110, section: '15.6.1' }]
					},
					{
						value: '502',
						name: 'Bad Gateway',
						meaning: 'The server in front got an invalid answer from the one behind it.',
						cites: [{ rfc: 9110, section: '15.6.3' }]
					},
					{
						value: '503',
						name: 'Service Unavailable',
						meaning: 'Overloaded or in maintenance. Try again later.',
						cites: [{ rfc: 9110, section: '15.6.4' }]
					},
					{
						value: '504',
						name: 'Gateway Timeout',
						meaning: 'The server behind took too long to answer.',
						cites: [{ rfc: 9110, section: '15.6.5' }]
					}
				]
			},
			{
				title: 'Common headers',
				valueLabel: 'Used in',
				intro: 'In the names, upper and lower case are the same. The RFC calls them header fields.',
				codes: [
					{
						value: 'Request',
						name: 'Host',
						meaning: 'Which site you want. The only header that HTTP/1.1 requires in every request.',
						cites: [{ rfc: 9110, section: '7.2' }, { rfc: 9112, section: '3.2' }]
					},
					{
						value: 'Request',
						name: 'Accept',
						meaning: 'Which formats the client understands.',
						cites: [{ rfc: 9110, section: '12.5.1' }]
					},
					{
						value: 'Request',
						name: 'Accept-Encoding',
						meaning: 'Which kinds of compression the client understands.',
						cites: [{ rfc: 9110, section: '12.5.3' }]
					},
					{
						value: 'Request',
						name: 'User-Agent',
						meaning: 'Which program is asking.',
						cites: [{ rfc: 9110, section: '10.1.5' }]
					},
					{
						value: 'Request',
						name: 'Authorization',
						meaning: 'Proof of who is asking, such as a token.',
						cites: [{ rfc: 9110, section: '11.6.2' }]
					},
					{
						value: 'Request',
						name: 'Cookie',
						meaning: 'What the server asked the browser to remember.',
						cites: [{ rfc: 6265, section: '4.2' }]
					},
					{
						value: 'Request',
						name: 'If-None-Match',
						meaning: 'Send it only if it is no longer this version.',
						cites: [{ rfc: 9110, section: '13.1.2' }]
					},
					{
						value: 'Request',
						name: 'Range',
						meaning: 'Send only these bytes.',
						cites: [{ rfc: 9110, section: '14.2' }]
					},
					{
						value: 'Response',
						name: 'Set-Cookie',
						meaning: 'Remember this and send it back next time.',
						cites: [{ rfc: 6265, section: '4.1' }]
					},
					{
						value: 'Response',
						name: 'ETag',
						meaning: 'The version of the content.',
						cites: [{ rfc: 9110, section: '8.8.3' }]
					},
					{
						value: 'Response',
						name: 'Location',
						meaning: 'Where to go, in a redirect. Also the address of what was created.',
						cites: [{ rfc: 9110, section: '10.2.2' }]
					},
					{
						value: 'Response',
						name: 'Strict-Transport-Security',
						meaning: 'From now on, only use HTTPS for this site.',
						cites: [{ rfc: 6797, section: '6.1' }]
					},
					{
						value: 'Both',
						name: 'Content-Type',
						meaning: 'The format of the content, such as text/html.',
						cites: [{ rfc: 9110, section: '8.3' }]
					},
					{
						value: 'Both',
						name: 'Content-Length',
						meaning: 'The size of the content in bytes.',
						cites: [{ rfc: 9110, section: '8.6' }]
					},
					{
						value: 'Both',
						name: 'Content-Encoding',
						meaning: 'How the content is compressed, such as gzip.',
						cites: [{ rfc: 9110, section: '8.4' }]
					},
					{
						value: 'Both',
						name: 'Transfer-Encoding',
						meaning: 'How the body is packed for the trip. Usually in chunks, because its size is not known yet. Only in HTTP/1.1.',
						cites: [{ rfc: 9112, section: '6.1' }, { rfc: 9113, section: '8.2.2' }]
					},
					{
						value: 'Both',
						name: 'Cache-Control',
						meaning: 'Who may keep a copy, and for how long.',
						cites: [{ rfc: 9111, section: '5.2' }]
					},
					{
						value: 'Both',
						name: 'Connection',
						meaning: 'Whether to keep the connection open. Only in HTTP/1.1.',
						cites: [{ rfc: 9110, section: '7.6.1' }, { rfc: 9113, section: '8.2.2' }]
					}
				]
			},
			{
				title: 'HTTP/2 frame types',
				valueLabel: 'Type',
				intro: 'What the type field says.',
				codes: [
					{
						value: '0x00',
						name: 'DATA',
						meaning: 'The content of a request or response.',
						cites: [{ rfc: 9113, section: '6.1' }]
					},
					{
						value: '0x01',
						name: 'HEADERS',
						meaning: 'Opens a stream and carries the headers, compressed.',
						cites: [{ rfc: 9113, section: '6.2' }]
					},
					{
						value: '0x02',
						name: 'PRIORITY',
						deprecated: true,
						meaning: 'Told the server what to send first.',
						cites: [{ rfc: 9113, section: '6.3' }, { rfc: 9113, section: '5.3.2' }]
					},
					{
						value: '0x03',
						name: 'RST_STREAM',
						meaning: 'Cancels one request without closing the connection.',
						cites: [{ rfc: 9113, section: '6.4' }]
					},
					{
						value: '0x04',
						name: 'SETTINGS',
						meaning: 'Tells the other side how to behave, such as the largest frame.',
						cites: [{ rfc: 9113, section: '6.5' }]
					},
					{
						value: '0x05',
						name: 'PUSH_PROMISE',
						meaning: 'Announces something the client did not ask for yet.',
						cites: [{ rfc: 9113, section: '6.6' }, { rfc: 9113, section: '8.4' }]
					},
					{
						value: '0x06',
						name: 'PING',
						meaning: 'Measures the round trip and checks that the connection works.',
						cites: [{ rfc: 9113, section: '6.7' }]
					},
					{
						value: '0x07',
						name: 'GOAWAY',
						meaning: 'The connection will close. Says which streams were still processed.',
						cites: [{ rfc: 9113, section: '6.8' }]
					},
					{
						value: '0x08',
						name: 'WINDOW_UPDATE',
						meaning: 'I have room for this many more bytes.',
						cites: [{ rfc: 9113, section: '6.9' }]
					},
					{
						value: '0x09',
						name: 'CONTINUATION',
						meaning: 'More headers that did not fit in the frame before.',
						cites: [{ rfc: 9113, section: '6.10' }]
					}
				]
			},
			{
				title: 'Versions',
				valueLabel: 'Year',
				intro: 'Three are in use. Methods, status codes and headers mean the same in all of them, with a few exceptions about the connection itself. What changes is how they travel.',
				codes: [
					{
						value: '1996',
						name: 'HTTP/1.0',
						deprecated: true,
						meaning: 'Text over TCP, normally with a new connection for each request.',
						cites: [{ rfc: 1945, section: '1.3' }]
					},
					{
						value: '1997',
						name: 'HTTP/1.1',
						meaning: 'Text over TCP. The connection stays open for the next request.',
						cites: [{ rfc: 9112, section: '9.3' }, { rfc: 2068 }]
					},
					{
						value: '2015',
						name: 'HTTP/2',
						meaning: 'Binary frames over TCP. Many requests at the same time in one connection.',
						cites: [{ rfc: 9113, section: '1' }, { rfc: 7540 }]
					},
					{
						value: '2022',
						name: 'HTTP/3',
						meaning: 'The same idea over QUIC, which runs on UDP. A lost packet delays only the requests it belongs to.',
						cites: [{ rfc: 9114, section: '1' }, { rfc: 9114, section: '1.1' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 9110, role: 'Defines what all versions have in common: methods, status codes and headers.' },
		{ rfc: 9112, role: 'Defines how HTTP/1.1 writes its messages.' },
		{ rfc: 9113, role: 'Defines HTTP/2.' },
		{ rfc: 9114, role: 'Defines HTTP/3.' },
		{ rfc: 9111, role: 'Defines caching.' },
		{ rfc: 894, role: 'Sets how much an Ethernet frame can carry.' },
		{ rfc: 1945, role: 'Described HTTP/1.0.' },
		{ rfc: 2068, role: 'The first edition of HTTP/1.1, from January 1997.' },
		{ rfc: 5789, role: 'Adds the PATCH method.' },
		{ rfc: 6265, role: 'Defines cookies.' },
		{ rfc: 6585, role: 'Adds status code 429.' },
		{ rfc: 6797, role: 'Lets a site require HTTPS.' },
		{ rfc: 7301, role: 'Defines how client and server choose the version.' },
		{ rfc: 7540, role: 'The first edition of HTTP/2, from May 2015.' },
		{ rfc: 7541, role: 'Defines how HTTP/2 compresses headers.' },
		{ rfc: 8470, role: 'Explains the risk of early data.' },
		{ rfc: 9000, role: 'Defines QUIC, which carries HTTP/3.' },
		{ rfc: 9293, role: 'Defines TCP, which carries the other versions.' },
		{ rfc: 9460, role: 'Lets DNS announce HTTP/3.' },
		{ rfc: 9846, role: 'Defines TLS, which makes it HTTPS.' }
	],
	beej: [
		'a-simple-stream-client',
		'sonofdataencap'
	]
};

export default data;
