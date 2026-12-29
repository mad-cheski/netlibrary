<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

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
