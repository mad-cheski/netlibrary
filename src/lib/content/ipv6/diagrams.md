<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the frame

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

### A chain of headers

Each header names the next one. The receiver follows the chain until it finds something that is not an extension header.

<EncapsulationDiagram
	caption="A fragment of a UDP datagram. Next header [44](#code-fragment) announces the fragment header, and [17](#code-udp) announces UDP."
	cites={[{ rfc: 8200, section: '4' }, { rfc: 8200, section: '4.5' }]}
	parts={[
		{ label: 'IPv6 header', size: '40 bytes, next header 44', layer: 'internet', grow: 3 },
		{ label: 'Fragment header', size: '8 bytes, next header 17', layer: 'internet', grow: 3 },
		{ label: 'UDP datagram', size: 'first piece', grow: 4 }
	]}
/>

### Getting an address

A device joins a network and configures itself, with no server involved.

<SequenceDiagram
	caption="Stateless address autoconfiguration. The device tests every address before it uses it."
	cites={[{ rfc: 4862, section: '4' }, { rfc: 4862, section: '5.4' }, { rfc: 4861, section: '6.3.7' }]}
	left="New device"
	right="Local network"
	steps={[
		{ from: 'left', message: 'Is anyone using fe80::10?', note: 'A [neighbor solicitation](/protocols/icmpv6#code-neighbor-solicitation). Nobody answers, so the device keeps this [link-local address](#code-link-local).' },
		{ from: 'left', message: '[Router solicitation](/protocols/icmpv6#code-router-solicitation)', note: 'Sent to ff02::2, the group of all routers.' },
		{ from: 'right', message: '[Router advertisement](/protocols/icmpv6#code-router-advertisement): 2001:db8:0:1::/64', note: 'The router announces the prefix of this network.' },
		{ from: 'left', message: 'Is anyone using 2001:db8:0:1::10?', note: 'Prefix plus the device’s own identifier. Nobody answers, so the address is ready.' }
	]}
/>

### Finding a MAC address

[Neighbor Discovery](/protocols/icmpv6) does the job of ARP, but it asks a small group instead of every device.

<SequenceDiagram
	caption="The group address ends in the last 24 bits of the address being looked up."
	cites={[{ rfc: 4861, section: '7.2.2' }, { rfc: 4291, section: '2.7.1' }]}
	left="2001:db8:0:1::10"
	right="2001:db8:0:1::1"
	steps={[
		{ from: 'left', message: '[Neighbor solicitation](/protocols/icmpv6#code-neighbor-solicitation): who has 2001:db8:0:1::1?', note: 'Sent to ff02::1:ff00:1. It carries the sender’s MAC address.' },
		{ from: 'right', message: '[Neighbor advertisement](/protocols/icmpv6#code-neighbor-advertisement): 00-00-5E-00-53-01', note: 'Sent only to the device that asked.' }
	]}
/>

### When a packet is too large

A router never splits an IPv6 packet. It discards the packet and reports the size that fits.

<SequenceDiagram
	caption="Path MTU discovery across a link that carries at most 1400 bytes."
	cites={[{ rfc: 8201, section: '3' }, { rfc: 4443, section: '3.2' }]}
	left="Host"
	right="Path to destination"
	steps={[
		{ from: 'left', message: '1500-byte packet', note: 'The next link carries only 1400 bytes.', stopped: true },
		{ from: 'right', message: 'Packet too big, MTU 1400', note: 'An ICMPv6 message, [type 2](/protocols/icmpv6#code-packet-too-big), from the router.' },
		{ from: 'left', message: '1400-byte packet', note: 'It fits, so it arrives whole.' }
	]}
/>
