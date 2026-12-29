/** Sections of Beej's Guide to Network Programming, by their anchor. `npm run check:citations` compares them with the guide. */
export const BEEJ_SECTIONS = {
	'two-types-of-internet-sockets': '2.1 Two Types of Internet Sockets',
	lowlevel: '2.2 Low level Nonsense and Network Theory',
	'ip-addresses-versions-4-and-6': '3.1 IP Addresses, versions 4 and 6',
	subnets: '3.1.1 Subnets',
	'byte-order': '3.2 Byte Order',
	structs: '3.3 structs',
	'ip-addresses-part-deux': '3.4 IP Addresses, Part Deux',
	'jumping-from-ipv4-to-ipv6': '4 Jumping from IPv4 to IPv6',
	'getaddrinfoprepare-to-launch': '5.1 getaddrinfo()',
	socket: '5.2 socket()',
	connect: '5.4 connect()',
	listen: '5.5 listen()',
	sendrecv: '5.7 send() and recv()',
	sendtorecv: '5.8 sendto() and recvfrom()',
	'close-and-shutdownget-outta-my-face': '5.9 close() and shutdown()',
	'a-simple-stream-server': '6.1 A Simple Stream Server',
	'a-simple-stream-client': '6.2 A Simple Stream Client',
	datagram: '6.3 Datagram Sockets',
	sendall: '7.4 Handling Partial send()s',
	sonofdataencap: '7.6 Son of Data Encapsulation',
	'broadcast-packetshello-world': '7.7 Broadcast Packets',
	getaddrinfoman: '9.5 getaddrinfo(), freeaddrinfo(), gai_strerror()',
	inet_ntopman: '9.14 inet_ntop(), inet_pton()'
} as const;
export type BeejSection = keyof typeof BEEJ_SECTIONS;

export const BEEJ_URL = 'https://beej.us/guide/bgnet/html/';
export const beejUrl = (section: BeejSection) => `${BEEJ_URL}#${section}`;
