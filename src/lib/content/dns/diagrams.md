<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import LookupDiagram from '#lib/components/LookupDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

A DNS message is the payload of a UDP datagram, or travels over a TCP connection, for example when it is long. Each row opens the payload of the row above.

<NestingDiagram
	caption="A question for www.example.com. The name takes 17 bytes, the type 2 and the class 2."
	cites={[{ rfc: 1035, section: '4.1.2' }, { rfc: 1035, section: '4.2.1' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 17 says: the payload is a UDP datagram.' },
		{ name: 'UDP header', layer: 'transport', header: 8, next: 'Destination port [53](/protocols/udp#code-dns) says: the data is for the DNS server.' },
		{ name: 'DNS header', layer: 'application', header: 12, next: '[Question count](#field-qdcount) 1 says: one [question](#field-question) follows.' }
	]}
	data={{ label: 'Question', size: 21 }}
/>

### What your device does

It asks one question and gets one answer. All the work happens at the resolver.

<SequenceDiagram
	caption="A lookup, seen from your device. RD and RA are [flags](#table-flags) of the header."
	cites={[{ rfc: 1034, section: '4.3.1' }, { rfc: 1034, section: '5.3.1' }]}
	left="Your device"
	right="Resolver"
	steps={[
		{ from: 'left', message: 'www.example.com, [type A](#code-a)?', note: 'Which IPv4 address does it have? [RD](#code-rd-recursion-desired) is set: please find the full answer.' },
		{ from: 'right', message: '192.0.2.80, valid for 300 seconds', note: 'Code [NOERROR](#code-noerror). [RA](#code-ra-recursion-available) is set: this server does full lookups.' }
	]}
/>

### What the resolver does

If it does not know the answer, it starts at the end of the name and asks its way forward. The highlighted part of the name is what each server is responsible for.

<LookupDiagram
	name="www.example.com"
	caption="A full lookup with nothing in memory. Only the last server knows the address. The others say who to ask next, with [NS records](#code-ns-name-server)."
	cites={[{ rfc: 1034, section: '5.3.3' }, { rfc: 1034, section: '4.3.1' }, { rfc: 9609, section: '2' }]}
	steps={[
		{ asked: 'a root server', known: 1, answer: '“I do not know, but these servers handle com.”', note: 'Every resolver starts with a built-in list of root servers.' },
		{ asked: 'a com server', known: 2, answer: '“I do not know, but these servers handle example.com.”', note: 'It also sends their addresses, in the [additional section](#field-additional).' },
		{ asked: 'an example.com server', known: 3, answer: '“The address is 192.0.2.80.”', note: 'This server holds the original record, so [AA](#code-aa-authoritative) is set.' }
	]}
/>

The resolver remembers every step. If someone asks for mail.example.com next, it goes straight to the third server.

### When the name does not exist

<SequenceDiagram
	caption="Resolvers also remember that a name does not exist."
	cites={[{ rfc: 2308, section: '5' }, { rfc: 1035, section: '4.1.1' }]}
	left="Resolver"
	right="example.com server"
	steps={[
		{ from: 'left', message: 'wwww.example.com, type A?', note: 'Someone typed one w too many.' },
		{ from: 'right', message: '[NXDOMAIN](#code-nxdomain)', note: 'No such name. The [SOA record](#code-soa-start-of-authority) in the reply says how long to remember that.' }
	]}
/>

### When the reply is too long

<SequenceDiagram
	caption="A long reply moves from UDP to TCP."
	cites={[{ rfc: 1035, section: '4.2.1' }, { rfc: 1035, section: '4.2.2' }, { rfc: 7766, section: '5' }]}
	left="Client"
	right="Server"
	steps={[
		{ from: 'left', message: 'Question over UDP', note: 'Most lookups need nothing more.' },
		{ from: 'right', message: 'Reply with [TC](#code-tc-truncated) set', note: 'Truncated: the whole reply does not fit in one datagram.' },
		{ from: 'left', message: 'The same question over TCP', note: 'Also to [port 53](#code-dns-over-tcp).' },
		{ from: 'right', message: 'The full reply', note: 'TCP allows up to 65,535 bytes. Two extra bytes in front give the length of the message.' }
	]}
/>

### Names inside a message

Dots are not sent. Each part of the name has its length in front, and a zero marks the end. When a name appears again, two bytes point back to the first one.

<EncapsulationDiagram
	caption="A reply that uses the name twice. A pointer starts with two bits set to 1. The other 14 say where to continue reading, so 0xC00C means byte 12."
	cites={[{ rfc: 1035, section: '4.1.2' }, { rfc: 1035, section: '4.1.4' }]}
	parts={[
		{ label: '3 www', size: 'byte 12', layer: 'application', grow: 1 },
		{ label: '7 example', size: 'byte 16', layer: 'application', grow: 1.4 },
		{ label: '3 com', size: 'byte 24', layer: 'application', grow: 1 },
		{ label: '0', size: 'byte 28', layer: 'application', grow: 0.9 },
		{ label: 'Type, class', size: '4 bytes', grow: 1.3 },
		{ label: '0xC00C', size: 'see byte 12', layer: 'application', grow: 1.3 }
	]}
/>
