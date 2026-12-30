import { DEFAULT_LOCALE, languageTag, type Locale } from '#lib/i18n/locales.ts';
import type { Citation, Rfc } from './types';

const RFCS: readonly Rfc[] = [
	{ number: 760, title: 'DoD standard Internet Protocol', published: 'January 1980', replacedBy: 791 },
	{ number: 761, title: 'DoD standard Transmission Control Protocol', published: 'January 1980', replacedBy: 793 },
	{ number: 768, title: 'User Datagram Protocol', published: 'August 1980' },
	{ number: 790, title: 'Assigned numbers', published: 'September 1981', replacedBy: 820 },
	{ number: 791, title: 'Internet Protocol', published: 'September 1981' },
	{ number: 792, title: 'Internet Control Message Protocol', published: 'September 1981' },
	{ number: 793, title: 'Transmission Control Protocol', published: 'September 1981', replacedBy: 9293 },
	{ number: 826, title: 'An Ethernet Address Resolution Protocol', published: 'November 1982' },
	{ number: 882, title: 'Domain names: Concepts and facilities', published: 'November 1983', replacedBy: 1034 },
	{ number: 883, title: 'Domain names: Implementation specification', published: 'November 1983', replacedBy: 1035 },
	{ number: 894, title: 'A Standard for the Transmission of IP Datagrams over Ethernet Networks', published: 'April 1984' },
	{ number: 895, title: 'A Standard for the Transmission of IP Datagrams over Experimental Ethernet Networks', published: 'April 1984' },
	{ number: 951, title: 'Bootstrap Protocol', published: 'September 1985' },
	{ number: 1034, title: 'Domain names - concepts and facilities', published: 'November 1987' },
	{ number: 1035, title: 'Domain names - implementation and specification', published: 'November 1987' },
	{ number: 1042, title: 'A Standard for the Transmission of IP Datagrams over IEEE 802 Networks', published: 'February 1988' },
	{ number: 1122, title: 'Requirements for Internet Hosts: Communication Layers', published: 'October 1989' },
	{ number: 1191, title: 'Path MTU Discovery', published: 'November 1990' },
	{ number: 1531, title: 'Dynamic Host Configuration Protocol', published: 'October 1993', replacedBy: 1541 },
	{ number: 1541, title: 'Dynamic Host Configuration Protocol', published: 'October 1993', replacedBy: 2131 },
	{ number: 1542, title: 'Clarifications and Extensions for the Bootstrap Protocol', published: 'October 1993' },
	{ number: 1752, title: 'The Recommendation for the IP Next Generation Protocol', published: 'January 1995' },
	{ number: 1812, title: 'Requirements for IP Version 4 Routers', published: 'June 1995' },
	{ number: 1883, title: 'Internet Protocol, Version 6 (IPv6) Specification', published: 'December 1995', replacedBy: 2460 },
	{ number: 1885, title: 'Internet Control Message Protocol (ICMPv6) for the Internet Protocol Version 6 (IPv6) Specification', published: 'December 1995', replacedBy: 2463 },
	{ number: 1945, title: 'Hypertext Transfer Protocol -- HTTP/1.0', published: 'May 1996' },
	{ number: 2018, title: 'TCP Selective Acknowledgment Options', published: 'October 1996' },
	{ number: 2068, title: 'Hypertext Transfer Protocol -- HTTP/1.1', published: 'January 1997', replacedBy: 2616 },
	{ number: 2131, title: 'Dynamic Host Configuration Protocol', published: 'March 1997' },
	{ number: 2132, title: 'DHCP Options and BOOTP Vendor Extensions', published: 'March 1997' },
	{ number: 2181, title: 'Clarifications to the DNS Specification', published: 'July 1997' },
	{ number: 2246, title: 'The TLS Protocol Version 1.0', published: 'January 1999', replacedBy: 4346 },
	{ number: 2308, title: 'Negative Caching of DNS Queries (DNS NCACHE)', published: 'March 1998' },
	{ number: 2460, title: 'Internet Protocol, Version 6 (IPv6) Specification', published: 'December 1998', replacedBy: 8200 },
	{ number: 2463, title: 'Internet Control Message Protocol (ICMPv6) for the Internet Protocol Version 6 (IPv6) Specification', published: 'December 1998', replacedBy: 4443 },
	{ number: 2464, title: 'Transmission of IPv6 Packets over Ethernet Networks', published: 'December 1998' },
	{ number: 2474, title: 'Definition of the Differentiated Services Field (DS Field) in the IPv4 and IPv6 Headers', published: 'December 1998' },
	{ number: 2782, title: 'A DNS RR for specifying the location of services (DNS SRV)', published: 'February 2000' },
	{ number: 3168, title: 'The Addition of Explicit Congestion Notification (ECN) to IP', published: 'September 2001' },
	{ number: 3396, title: 'Encoding Long Options in the Dynamic Host Configuration Protocol (DHCPv4)', published: 'November 2002' },
	{ number: 3442, title: 'The Classless Static Route Option for Dynamic Host Configuration Protocol (DHCP) version 4', published: 'December 2002' },
	{ number: 3542, title: 'Advanced Sockets Application Program Interface (API) for IPv6', published: 'May 2003' },
	{ number: 3596, title: 'DNS Extensions to Support IP Version 6', published: 'October 2003' },
	{ number: 3849, title: 'IPv6 Address Prefix Reserved for Documentation', published: 'July 2004' },
	{ number: 3927, title: 'Dynamic Configuration of IPv4 Link-Local Addresses', published: 'May 2005' },
	{ number: 4033, title: 'DNS Security Introduction and Requirements', published: 'March 2005' },
	{ number: 4035, title: 'Protocol Modifications for the DNS Security Extensions', published: 'March 2005' },
	{ number: 4193, title: 'Unique Local IPv6 Unicast Addresses', published: 'October 2005' },
	{ number: 4253, title: 'The Secure Shell (SSH) Transport Layer Protocol', published: 'January 2006' },
	{ number: 4291, title: 'IP Version 6 Addressing Architecture', published: 'February 2006' },
	{ number: 4302, title: 'IP Authentication Header', published: 'December 2005' },
	{ number: 4303, title: 'IP Encapsulating Security Payload (ESP)', published: 'December 2005' },
	{ number: 4346, title: 'The Transport Layer Security (TLS) Protocol Version 1.1', published: 'April 2006', replacedBy: 5246 },
	{ number: 4443, title: 'Internet Control Message Protocol (ICMPv6) for the Internet Protocol Version 6 (IPv6) Specification', published: 'March 2006' },
	{ number: 4632, title: 'Classless Inter-domain Routing (CIDR): The Internet Address Assignment and Aggregation Plan', published: 'August 2006' },
	{ number: 4861, title: 'Neighbor Discovery for IP version 6 (IPv6)', published: 'September 2007' },
	{ number: 4862, title: 'IPv6 Stateless Address Autoconfiguration', published: 'September 2007' },
	{ number: 4890, title: 'Recommendations for Filtering ICMPv6 Messages in Firewalls', published: 'May 2007' },
	{ number: 5116, title: 'An Interface and Algorithms for Authenticated Encryption', published: 'January 2008' },
	{ number: 5227, title: 'IPv4 Address Conflict Detection', published: 'July 2008' },
	{ number: 5246, title: 'The Transport Layer Security (TLS) Protocol Version 1.2', published: 'August 2008', replacedBy: 9846 },
	{ number: 5280, title: 'Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile', published: 'May 2008' },
	{ number: 5321, title: 'Simple Mail Transfer Protocol', published: 'October 2008' },
	{ number: 5452, title: 'Measures for Making DNS More Resilient against Forged Answers', published: 'January 2009' },
	{ number: 5494, title: 'IANA Allocation Guidelines for the Address Resolution Protocol (ARP)', published: 'April 2009' },
	{ number: 5681, title: 'TCP Congestion Control', published: 'September 2009' },
	{ number: 5737, title: 'IPv4 Address Blocks Reserved for Documentation', published: 'January 2010' },
	{ number: 5789, title: 'PATCH Method for HTTP', published: 'March 2010' },
	{ number: 5905, title: 'Network Time Protocol Version 4: Protocol and Algorithms Specification', published: 'June 2010' },
	{ number: 5952, title: 'A Recommendation for IPv6 Address Text Representation', published: 'August 2010' },
	{ number: 6066, title: 'Transport Layer Security (TLS) Extensions: Extension Definitions', published: 'January 2011' },
	{ number: 6101, title: 'The Secure Sockets Layer (SSL) Protocol Version 3.0', published: 'August 2011' },
	{ number: 6265, title: 'HTTP State Management Mechanism', published: 'April 2011' },
	{ number: 6298, title: 'Computing TCP’s Retransmission Timer', published: 'June 2011' },
	{ number: 6335, title: 'Internet Assigned Numbers Authority (IANA) Procedures for the Management of the Service Name and Transport Protocol Port Number Registry', published: 'August 2011' },
	{ number: 6437, title: 'IPv6 Flow Label Specification', published: 'November 2011' },
	{ number: 6585, title: 'Additional HTTP Status Codes', published: 'April 2012' },
	{ number: 6633, title: 'Deprecation of ICMP Source Quench Messages', published: 'May 2012' },
	{ number: 6797, title: 'HTTP Strict Transport Security (HSTS)', published: 'November 2012' },
	{ number: 6864, title: 'Updated Specification of the IPv4 ID Field', published: 'February 2013' },
	{ number: 6891, title: 'Extension Mechanisms for DNS (EDNS(0))', published: 'April 2013' },
	{ number: 6895, title: 'Domain Name System (DNS) IANA Considerations', published: 'April 2013' },
	{ number: 6918, title: 'Formally Deprecating Some ICMPv4 Message Types', published: 'April 2013' },
	{ number: 7301, title: 'Transport Layer Security (TLS) Application-Layer Protocol Negotiation Extension', published: 'July 2014' },
	{ number: 7323, title: 'TCP Extensions for High Performance', published: 'September 2014' },
	{ number: 7540, title: 'Hypertext Transfer Protocol Version 2 (HTTP/2)', published: 'May 2015', replacedBy: 9113 },
	{ number: 7541, title: 'HPACK: Header Compression for HTTP/2', published: 'May 2015' },
	{ number: 7568, title: 'Deprecating Secure Sockets Layer Version 3.0', published: 'June 2015' },
	{ number: 7766, title: 'DNS Transport over TCP - Implementation Requirements', published: 'March 2016' },
	{ number: 7858, title: 'Specification for DNS over Transport Layer Security (TLS)', published: 'May 2016' },
	{ number: 8085, title: 'UDP Usage Guidelines', published: 'March 2017' },
	{ number: 8200, title: 'Internet Protocol, Version 6 (IPv6) Specification', published: 'July 2017' },
	{ number: 8201, title: 'Path MTU Discovery for IP version 6', published: 'July 2017' },
	{ number: 8446, title: 'The Transport Layer Security (TLS) Protocol Version 1.3', published: 'August 2018', replacedBy: 9846 },
	{ number: 8470, title: 'Using Early Data in HTTP', published: 'September 2018' },
	{ number: 8484, title: 'DNS Queries over HTTPS (DoH)', published: 'October 2018' },
	{ number: 8996, title: 'Deprecating TLS 1.0 and TLS 1.1', published: 'March 2021' },
	{ number: 9000, title: 'QUIC: A UDP-Based Multiplexed and Secure Transport', published: 'May 2021' },
	{ number: 9001, title: 'Using TLS to Secure QUIC', published: 'May 2021' },
	{ number: 9110, title: 'HTTP Semantics', published: 'June 2022' },
	{ number: 9111, title: 'HTTP Caching', published: 'June 2022' },
	{ number: 9112, title: 'HTTP/1.1', published: 'June 2022' },
	{ number: 9113, title: 'HTTP/2', published: 'June 2022' },
	{ number: 9114, title: 'HTTP/3', published: 'June 2022' },
	{ number: 9293, title: 'Transmission Control Protocol (TCP)', published: 'August 2022' },
	{ number: 9460, title: 'Service Binding and Parameter Specification via the DNS (SVCB and HTTPS Resource Records)', published: 'November 2023' },
	{ number: 9499, title: 'DNS Terminology', published: 'March 2024' },
	{ number: 9525, title: 'Service Identity in TLS', published: 'November 2023' },
	{ number: 9542, title: 'IANA Considerations and IETF Protocol and Documentation Usage for IEEE 802 Parameters', published: 'April 2024' },
	{ number: 9609, title: 'Initializing a DNS Resolver with Priming Queries', published: 'February 2025' },
	{ number: 9637, title: 'Expanding the IPv6 Documentation Space', published: 'August 2024' },
	{ number: 9777, title: 'Multicast Listener Discovery Version 2 (MLDv2) for IPv6', published: 'March 2025' },
	{ number: 9846, title: 'The Transport Layer Security (TLS) Protocol Version 1.3', published: 'July 2026' },
	{ number: 9849, title: 'TLS Encrypted Client Hello', published: 'March 2026' },
	{ number: 9915, title: 'Dynamic Host Configuration Protocol for IPv6 (DHCPv6)', published: 'January 2026' },
	{ number: 10015, title: 'Deprecating Obsolete Key Exchange Methods in TLS 1.2 and DTLS 1.2', published: 'July 2026' }
];

const BY_NUMBER: ReadonlyMap<number, Rfc> = new Map(RFCS.map((rfc) => [rfc.number, rfc]));

export function getRfc(number: number): Rfc {
	const rfc = BY_NUMBER.get(number);
	if (!rfc) {
		throw new Error(`RFC ${number} is cited but missing from src/lib/content/rfcs.ts`);
	}
	return rfc;
}

const MONTHS = [
	'January', 'February', 'March', 'April', 'May', 'June',
	'July', 'August', 'September', 'October', 'November', 'December'
];

/** When an RFC was published, such as "September 1981", in the language of the reader. */
export function publicationDate({ published }: Pick<Rfc, 'published'>, locale: Locale): string {
	if (locale === DEFAULT_LOCALE) return published;
	const [month, year] = published.split(' ');
	const date = new Date(Date.UTC(Number(year), MONTHS.indexOf(month)));
	const text = date.toLocaleDateString(languageTag(locale), { month: 'long', year: 'numeric', timeZone: 'UTC' });
	return text.charAt(0).toUpperCase() + text.slice(1);
}

export function citationAnchor({ section, page }: Citation): string {
	// The RFC Editor's pages have no anchor for page 1, which is where the document opens anyway.
	if (page !== undefined) return page > 1 ? `page-${page}` : '';
	if (!section) return '';
	// Appendices are named by letter, such as "A.2".
	return /^[A-Z]/.test(section) ? `appendix-${section}` : `section-${section}`;
}

export function citationUrl(citation: Citation): string {
	const anchor = citationAnchor(citation);
	return `https://www.rfc-editor.org/rfc/rfc${citation.rfc}.html${anchor && `#${anchor}`}`;
}

export function citationLabel({ rfc, section, page }: Citation): string {
	if (section) return `RFC ${rfc} §${section}`;
	return page === undefined ? `RFC ${rfc}` : `RFC ${rfc} p. ${page}`;
}
