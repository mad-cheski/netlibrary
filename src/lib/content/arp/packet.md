<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

An ARP packet is the payload of an Ethernet frame. It is not inside an IPv4 packet: it sits in the place where the IPv4 packet would be. That is why routers do not forward it.

<NestingDiagram
	caption="ARP over Ethernet. A payload has at least 46 bytes, so Ethernet fills the space after the 28 bytes of ARP."
	cites={[{ rfc: 826 }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0806](/protocols/ethernet#code-arp) says: the payload is an ARP packet.' },
		{ name: 'ARP packet', layer: 'link', header: 28, next: '[Operation](#field-operation) says whether it is a request or a reply.' }
	]}
	data={{ label: 'Padding', size: 18 }}
/>
