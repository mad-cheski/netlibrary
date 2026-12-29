<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

An ICMPv6 message is the payload of an IPv6 packet, in the place where TCP or UDP would be. Each row opens the payload of the row above.

<NestingDiagram
	caption="A neighbor solicitation with the MAC address of the sender as an option."
	cites={[{ rfc: 4443, section: '2.1' }, { rfc: 4861, section: '4.3' }, { rfc: 2464, section: '3' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x86DD](/protocols/ethernet#code-ipv6) says: the payload is an IPv6 packet.' },
		{ name: 'IPv6 header', layer: 'internet', header: 40, next: '[Next header](/protocols/ipv6#field-next-header) [58](/protocols/ipv6#code-icmpv6) says: the payload is an ICMPv6 message.' },
		{ name: 'ICMPv6 message', layer: 'internet', header: 24, next: '[Type 135](#code-neighbor-solicitation) says: this is a neighbor solicitation. The option is of type [1](#code-source-link-layer-address).' }
	]}
	data={{ label: 'Option', size: 8 }}
/>
