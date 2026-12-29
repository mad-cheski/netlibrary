<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

An ICMP message does not travel on its own. It is the payload of an IPv4 packet, in the place where TCP or UDP would be, and that packet is the payload of an Ethernet frame. Each row opens the payload of the row above.

<NestingDiagram
	caption="A ping with 56 bytes of data. IPv4 sees 64 bytes of payload and does not look inside."
	cites={[{ rfc: 792, page: 1 }, { rfc: 791, section: '3.1' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 1 says: the payload is an ICMP message.' },
		{ name: 'ICMP header', layer: 'internet', header: 8, next: '[Type 8](#code-echo-request) says: this is an echo request, and the rest is data to send back.' }
	]}
	data={{ label: 'Data', size: 56 }}
/>

So ICMP uses IPv4 as if it were a layer above it. Even so, it counts as part of layer 3, because it does a job of IPv4 itself: every device that has IPv4 must also have ICMP.
