<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

An IPv6 packet is the payload of an Ethernet frame, just like an IPv4 packet, but with another EtherType. Each row opens the payload of the row above.

<NestingDiagram
	caption="A TCP segment in an IPv6 packet. The larger header leaves 20 bytes less for data than IPv4."
	cites={[{ rfc: 8200, section: '3' }, { rfc: 2464, section: '3' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x86DD](/protocols/ethernet#code-ipv6) says: the payload is an IPv6 packet.' },
		{ name: 'IPv6 header', layer: 'internet', header: 40, next: '[Next header](#field-next-header) [6](#code-tcp) says: the payload is a TCP segment.' },
		{ name: 'TCP header', layer: 'transport', header: 20 }
	]}
	data={{ label: 'Data', size: 1440 }}
/>

### Size limits

| Limit                                        | Value        | Source                              |
| -------------------------------------------- | ------------ | ----------------------------------- |
| Smallest MTU a link may have                 | 1280 bytes   | <Cite rfc={8200} section="5" />     |
| Largest packet on Ethernet, by default       | 1500 bytes   | <Cite rfc={2464} section="2" />     |
| Largest payload the length field can express | 65,535 bytes | <Cite rfc={8200} section="3" />     |
| Largest reassembled packet a host must accept | 1500 bytes  | <Cite rfc={8200} section="5" />     |
| Time to wait for missing fragments           | 60 s         | <Cite rfc={8200} section="4.5" />   |
