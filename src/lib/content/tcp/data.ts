import type { ProtocolData } from '../types';

const data: ProtocolData = {
	name: 'TCP',
	fullName: 'Transmission Control Protocol',
	layer: 'transport',
	companion: false,
	summary:
		'Gives two programs a reliable connection: everything sent arrives complete and in order, or the program finds out.',
	facts: [
		{ label: 'IP protocol number', value: '6' },
		{ label: 'Header size', value: '20 to 60 bytes' },
		{ label: 'Unit of data', value: 'Segment' }
	],
	outline: [
		{ id: 'segment', title: 'Inside the packet' },
		'header',
		{ id: 'opening', title: 'Opening a connection' },
		{ id: 'stream', title: 'Sending data' },
		{ id: 'loss', title: 'When a segment is lost' },
		{ id: 'speed', title: 'How fast to send' },
		{ id: 'closing', title: 'Closing a connection' },
		'codes'
	],
	headerTitle: 'Header',
	headerIntro:
		'Each row is 32 bits. The first five rows are always present. Pick a field to read what it does.',
	header: [
		{
			id: 'source-port',
			name: 'Source port',
			bits: 16,
			summary: 'The program that sent the segment.',
			detail:
				'Together with the other port and the two IP addresses, it identifies the connection. That is how a server keeps many clients apart on a single port.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.4.1' }]
		},
		{
			id: 'destination-port',
			name: 'Destination port',
			bits: 16,
			summary: 'The program that should receive it.',
			detail:
				'Servers wait on a known port, such as 443 for HTTPS.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 6335, section: '6' }]
		},
		{
			id: 'sequence',
			name: 'Sequence number',
			bits: 32,
			summary: 'Position of the first data byte in the stream.',
			detail:
				'TCP numbers bytes, not segments. In a segment with SYN, it is the starting number, and the first data byte is the next one.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.4' }]
		},
		{
			id: 'acknowledgment',
			name: 'Acknowledgment number',
			bits: 32,
			summary: 'The next byte the sender of this segment expects.',
			detail:
				'It confirms everything before that byte. A value of 1101 means “I have all bytes up to 1100”.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.4' }]
		},
		{
			id: 'data-offset',
			name: 'Data offset',
			short: 'Offset',
			bits: 4,
			summary: 'Header length, counted in 32-bit words.',
			detail:
				'It shows where the data begins. The smallest value is 5, which means 20 bytes. The largest is 15, which means 60 bytes and leaves room for 40 bytes of options.',
			cites: [{ rfc: 9293, section: '3.1' }]
		},
		{
			id: 'reserved',
			name: 'Reserved',
			short: 'Rsrvd',
			bits: 4,
			summary: 'Must be zero.',
			detail:
				'Kept for future flags. A receiver ignores these bits if it does not know them.',
			cites: [{ rfc: 9293, section: '3.1' }]
		},
		{
			id: 'cwr',
			name: 'Congestion window reduced',
			short: 'CWR',
			bits: 1,
			summary: 'The sender has slowed down.',
			detail:
				'It answers ECE, so that the receiver stops repeating the warning.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 3168, section: '6.1.2' }]
		},
		{
			id: 'ece',
			name: 'ECN echo',
			short: 'ECE',
			bits: 1,
			summary: 'The network is congested.',
			detail:
				'The receiver sets it when a router marked a packet with the ECN bits of the IP header.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 3168, section: '6.1.3' }]
		},
		{
			id: 'urg',
			name: 'Urgent',
			short: 'URG',
			bits: 1,
			summary: 'The urgent pointer has a meaning.',
			detail:
				'New programs should not use it.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.8.5' }]
		},
		{
			id: 'ack',
			name: 'Acknowledgment',
			short: 'ACK',
			bits: 1,
			summary: 'The acknowledgment number has a meaning.',
			detail:
				'Set on every segment once the connection is open.',
			cites: [{ rfc: 9293, section: '3.1' }]
		},
		{
			id: 'psh',
			name: 'Push',
			short: 'PSH',
			bits: 1,
			summary: 'Deliver the data without waiting for more.',
			detail:
				'It does not mark the end of a message. Senders normally set it when they have nothing else to send.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.9.1.2' }]
		},
		{
			id: 'rst',
			name: 'Reset',
			short: 'RST',
			bits: 1,
			summary: 'Ends the connection at once.',
			detail:
				'Sent when a segment does not belong to any connection, for example because the port is closed.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.10.7.1' }]
		},
		{
			id: 'syn',
			name: 'Synchronize',
			short: 'SYN',
			bits: 1,
			summary: 'Opens a connection.',
			detail:
				'It announces the starting sequence number. It counts as one byte, so it must be acknowledged.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.5' }]
		},
		{
			id: 'fin',
			name: 'Finish',
			short: 'FIN',
			bits: 1,
			summary: 'The sender has no more data.',
			detail:
				'It closes one direction only. The other side can still send. It also counts as one byte.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.6' }]
		},
		{
			id: 'window',
			name: 'Window',
			bits: 16,
			summary: 'How many more bytes the receiver can take.',
			detail:
				'The count starts at the acknowledgment number. If both sides agreed on a window scale, the value is multiplied by it, except in a segment with SYN.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 7323, section: '2.2' }]
		},
		{
			id: 'checksum',
			name: 'Checksum',
			bits: 16,
			summary: 'Detects errors in the header, the data and the IP addresses.',
			detail:
				'It is never optional, and it includes the same kind of pseudo-header that UDP uses.',
			cites: [{ rfc: 9293, section: '3.1' }]
		},
		{
			id: 'urgent-pointer',
			name: 'Urgent pointer',
			bits: 16,
			summary: 'Where the urgent data ends.',
			detail:
				'It has a meaning only when URG is set.',
			cites: [{ rfc: 9293, section: '3.1' }]
		},
		{
			id: 'options',
			name: 'Options',
			bits: null,
			size: '0 to 40 bytes',
			summary: 'Extra features, such as the largest segment size.',
			detail:
				'Most of them are agreed on when the connection opens. Zeros pad the header to a 32-bit boundary.',
			cites: [{ rfc: 9293, section: '3.1' }, { rfc: 9293, section: '3.2' }]
		}
	],
	codeSection: {
		title: 'Flags, states and options',
		tables: [
			{
				title: 'Flags',
				valueLabel: 'Value',
				intro: 'The value of each flag in the byte that holds all eight. Values add up when several are set.',
				codes: [
					{
						value: '0x80',
						name: 'CWR, congestion window reduced',
						meaning: 'The sender slowed down after a warning.',
						cites: [{ rfc: 9293, section: '3.1' }, { rfc: 3168, section: '6.1.2' }]
					},
					{
						value: '0x40',
						name: 'ECE, ECN echo',
						meaning: 'A router marked a packet because of congestion.',
						cites: [{ rfc: 9293, section: '3.1' }, { rfc: 3168, section: '6.1.3' }]
					},
					{
						value: '0x20',
						name: 'URG, urgent',
						meaning: 'The urgent pointer has a meaning.',
						cites: [{ rfc: 9293, section: '3.1' }]
					},
					{
						value: '0x10',
						name: 'ACK, acknowledgment',
						meaning: 'The acknowledgment number has a meaning.',
						cites: [{ rfc: 9293, section: '3.1' }]
					},
					{
						value: '0x08',
						name: 'PSH, push',
						meaning: 'Deliver the data now.',
						cites: [{ rfc: 9293, section: '3.1' }]
					},
					{
						value: '0x04',
						name: 'RST, reset',
						meaning: 'End the connection at once.',
						cites: [{ rfc: 9293, section: '3.1' }]
					},
					{
						value: '0x02',
						name: 'SYN, synchronize',
						meaning: 'Open a connection.',
						cites: [{ rfc: 9293, section: '3.1' }]
					},
					{
						value: '0x01',
						name: 'FIN, finish',
						meaning: 'No more data from this side.',
						cites: [{ rfc: 9293, section: '3.1' }]
					}
				]
			},
			{
				title: 'Common combinations',
				valueLabel: 'Value',
				intro: 'What a packet capture usually shows.',
				codes: [
					{
						value: '0x02',
						name: 'SYN alone',
						meaning: 'First step of the handshake: a client asks to connect.',
						cites: [{ rfc: 9293, section: '3.5' }]
					},
					{
						value: '0x12',
						name: 'SYN and ACK',
						meaning: 'Second step of the handshake: the server accepts.',
						cites: [{ rfc: 9293, section: '3.5' }]
					},
					{
						value: '0x10',
						name: 'ACK alone',
						meaning: 'Confirms data, or carries data in the middle of a transfer.',
						cites: [{ rfc: 9293, section: '3.5' }]
					},
					{
						value: '0x18',
						name: 'PSH and ACK',
						meaning: 'Data, with nothing else waiting to be sent.',
						cites: [{ rfc: 9293, section: '3.9.1.2' }]
					},
					{
						value: '0x11',
						name: 'FIN and ACK',
						meaning: 'This side has finished sending.',
						cites: [{ rfc: 9293, section: '3.6' }]
					},
					{
						value: '0x14',
						name: 'RST and ACK',
						meaning: 'The answer to a SYN when the port is closed.',
						cites: [{ rfc: 9293, section: '3.10.7.1' }]
					}
				]
			},
			{
				title: 'Connection states',
				valueLabel: 'Side',
				intro: 'The names used by the RFC. Tools such as ss and netstat spell some of them differently, such as ESTAB or TIME_WAIT. “First” is the side that closes first.',
				codes: [
					{
						value: 'Server',
						name: 'LISTEN',
						meaning: 'Waiting for clients.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'Client',
						name: 'SYN-SENT',
						meaning: 'Asked to connect and is waiting for the answer.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'Server',
						name: 'SYN-RECEIVED',
						meaning: 'Accepted, and is waiting for the confirmation.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'Both',
						name: 'ESTABLISHED',
						meaning: 'Open. Data can flow in both directions.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'First',
						name: 'FIN-WAIT-1',
						meaning: 'Sent its FIN and is waiting for the acknowledgment.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'First',
						name: 'FIN-WAIT-2',
						meaning: 'Its FIN was acknowledged. Waiting for the FIN of the other side.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'Second',
						name: 'CLOSE-WAIT',
						meaning: 'Received a FIN. The program still has to close its side.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'Second',
						name: 'LAST-ACK',
						meaning: 'Sent its own FIN and is waiting for the last acknowledgment.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'Both',
						name: 'CLOSING',
						meaning: 'Both sides sent a FIN at the same time.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					},
					{
						value: 'First',
						name: 'TIME-WAIT',
						meaning: 'Finished, but keeps the connection in memory for a while.',
						cites: [{ rfc: 9293, section: '3.3.2' }]
					}
				]
			},
			{
				title: 'Options',
				valueLabel: 'Kind',
				intro: 'Options 2, 3 and 4 appear only in segments with SYN.',
				codes: [
					{
						value: '0',
						name: 'End of options',
						meaning: 'What follows is padding.',
						cites: [{ rfc: 9293, section: '3.2' }]
					},
					{
						value: '1',
						name: 'No operation',
						meaning: 'One byte of padding between options.',
						cites: [{ rfc: 9293, section: '3.2' }]
					},
					{
						value: '2',
						name: 'Maximum segment size (MSS)',
						meaning: 'The largest amount of data this side accepts in one segment.',
						cites: [{ rfc: 9293, section: '3.2' }, { rfc: 9293, section: '3.7.1' }]
					},
					{
						value: '3',
						name: 'Window scale',
						meaning: 'How many times to double the window value.',
						cites: [{ rfc: 7323, section: '2.2' }]
					},
					{
						value: '4',
						name: 'SACK permitted',
						meaning: 'This side understands option 5.',
						cites: [{ rfc: 2018, section: '2' }]
					},
					{
						value: '5',
						name: 'Selective acknowledgment (SACK)',
						meaning: 'Lists data that arrived after a gap, so only the gap is sent again.',
						cites: [{ rfc: 2018, section: '3' }]
					},
					{
						value: '8',
						name: 'Timestamps',
						meaning: 'Measures the time to the other side and back.',
						cites: [{ rfc: 7323, section: '3.2' }]
					}
				]
			},
			{
				title: 'Common services over TCP',
				valueLabel: 'Port',
				intro: 'The port on the server side.',
				codes: [
					{
						value: '22',
						name: 'SSH',
						meaning: 'Secure access to another computer.',
						cites: [{ rfc: 4253, section: '4.1' }]
					},
					{
						value: '25',
						name: 'SMTP',
						meaning: 'Moves email between servers.',
						cites: [{ rfc: 5321, section: '4.5.4.2' }]
					},
					{
						value: '53',
						name: 'DNS',
						meaning: 'The same service as over UDP, for answers that do not fit there.',
						cites: [{ rfc: 1035, section: '4.2.1' }, { rfc: 1035, section: '4.2.2' }]
					},
					{
						value: '80',
						name: 'HTTP',
						meaning: 'Web pages, not encrypted.',
						cites: [{ rfc: 9110, section: '4.2.1' }]
					},
					{
						value: '443',
						name: 'HTTPS',
						meaning: 'Web pages, encrypted.',
						cites: [{ rfc: 9110, section: '4.2.2' }]
					}
				]
			}
		]
	},
	references: [
		{ rfc: 9293, role: 'Defines TCP. The current specification.' },
		{ rfc: 791, role: 'Defines IPv4 and its protocol field.' },
		{ rfc: 894, role: 'Sets how much an Ethernet frame can carry.' },
		{ rfc: 761, role: 'An early edition, from January 1980.' },
		{ rfc: 793, role: 'The edition of September 1981, in use for 40 years.' },
		{ rfc: 1035, role: 'Assigns port 53 to DNS.' },
		{ rfc: 2018, role: 'Defines selective acknowledgments.' },
		{ rfc: 3168, role: 'Defines the ECE and CWR flags.' },
		{ rfc: 4253, role: 'Assigns port 22 to SSH.' },
		{ rfc: 5321, role: 'Assigns port 25 to SMTP.' },
		{ rfc: 5681, role: 'Defines congestion control.' },
		{ rfc: 6298, role: 'Defines how long to wait before sending again.' },
		{ rfc: 6335, role: 'Divides the ports into three ranges.' },
		{ rfc: 7323, role: 'Defines window scale and timestamps.' },
		{ rfc: 9110, role: 'Assigns ports 80 and 443 to HTTP and HTTPS.' }
	],
	beej: [
		'byte-order',
		'connect',
		'listen',
		'sendrecv',
		'sendall',
		'close-and-shutdownget-outta-my-face',
		'a-simple-stream-server',
		'a-simple-stream-client'
	]
};

export default data;
