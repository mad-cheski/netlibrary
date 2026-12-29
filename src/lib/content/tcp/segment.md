<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

A TCP segment is the payload of an IP packet. Each row opens the payload of the row above.

<NestingDiagram
	caption="A full segment without options. 1460 bytes is the most that fits in one frame over IPv4."
	cites={[{ rfc: 9293, section: '3.1' }, { rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 6 says: the payload is a TCP segment.' },
		{ name: 'TCP header', layer: 'transport', header: 20, next: 'The [destination port](#field-destination-port) says which program gets the data. The [data offset](#field-data-offset) says where the data starts.' }
	]}
	data={{ label: 'Data', size: 1460 }}
/>

### How much data fits

The **MSS** is the largest amount of data that a side accepts in one segment. It is announced in the SYN and does not include the headers. <Cite rfc={9293} section="3.7.1" />

| Situation                         | MSS |
| --------------------------------- | ----------- |
| Ethernet with IPv4: 1500 − 40     | 1460 bytes |
| Ethernet with IPv6: 1500 − 60     | 1440 bytes |
| Not announced, IPv4               | 536 bytes |
| Not announced, IPv6               | 1220 bytes |
