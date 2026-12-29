<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

A UDP datagram is the payload of an IP packet. Each row opens the payload of the row above.

<NestingDiagram
	caption="1472 bytes is the most that fits in one frame over IPv4."
	cites={[{ rfc: 768, page: 3 }, { rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 17 says: the payload is a UDP datagram.' },
		{ name: 'UDP header', layer: 'transport', header: 8, next: 'The [destination port](#field-destination-port) says which program gets the data.' }
	]}
	data={{ label: 'Data', size: 1472 }}
/>

### Size limits

| Limit                                 | Value        | Source                               |
| ------------------------------------- | ------------ | ------------------------------------ |
| Smallest datagram, with no data       | 8 bytes      | <Cite rfc={768} page={2} />          |
| Most data in one datagram over IPv4   | 65,507 bytes | <Cite rfc={8085} section="1" />      |
| Most data in one datagram over IPv6   | 65,527 bytes | <Cite rfc={8085} section="1" />      |

These limits are not a good target. A datagram larger than the path MTU is split into fragments, and losing one fragment loses all of it. Some networks drop fragments altogether, so programs should keep each datagram small enough for one packet. <Cite rfc={8085} section="3.2" />
