<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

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

So ICMP uses IPv4 as if it were a layer above it. Even so, it counts as part of layer 3, because it does a job of IPv4 itself: every device that has IPv4 must also have ICMP. <Cite rfc={792} page={1} />

### Inside an error message

An error has a packet inside the packet: the payload of ICMP is the beginning of the packet that failed. This one reports a UDP datagram that was sent to a closed port.

<NestingDiagram
	caption="The original header and the first 8 bytes of its data are the minimum. Many devices send back more."
	cites={[{ rfc: 792, page: 4 }, { rfc: 1122, section: '3.2.2', page: 38 }, { rfc: 1812, section: '4.3.2.3' }]}
	rows={[
		{ name: 'New IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 1 says: the payload is an ICMP message. This header goes from the device that found the problem to the sender.' },
		{ name: 'ICMP header', layer: 'internet', header: 8, next: '[Type 3](#code-destination-unreachable), [code 3](#code-port-unreachable) says: the port is closed, and the payload is the packet that failed.' },
		{ name: 'Original IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 17 says: it carried UDP. The 8 bytes that follow are the [UDP header](/protocols/udp#header), and its ports tell the sender which program the error is for.' }
	]}
	data={{ label: 'Start of its data', size: 8 }}
/>

### Ping

Ping measures the time between a request and its reply.

<SequenceDiagram
	caption="Two echo requests. The [identifier](#field-identifier) stays the same, and the [sequence number](#field-sequence) goes up."
	cites={[{ rfc: 792, page: 14 }]}
	left="192.0.2.10"
	right="198.51.100.7"
	steps={[
		{ from: 'left', message: 'Echo request, sequence 1', note: '[Type 8](#code-echo-request), code 0, with 56 bytes of data.' },
		{ from: 'right', message: 'Echo reply, sequence 1', note: '[Type 0](#code-echo-reply), with the same identifier and the same data.' },
		{ from: 'left', message: 'Echo request, sequence 2', note: '[Type 8](#code-echo-request) again, for the next request.' },
		{ from: 'right', message: 'Echo reply, sequence 2', note: 'The number matches the reply to its request.' }
	]}
/>

### Traceroute

Traceroute finds the routers on a path by making packets expire on purpose. This version uses echo requests. Others send UDP packets instead.

<SequenceDiagram
	caption="Each packet gets one hop further than the last."
	cites={[{ rfc: 1812, section: '5.3.1' }, { rfc: 792, page: 6 }]}
	left="Host"
	right="Path to destination"
	steps={[
		{ from: 'left', message: 'Echo request, TTL 1', note: 'Router 1 lowers the [TTL](/protocols/ipv4#field-ttl) to 0 and discards the packet.', stopped: true },
		{ from: 'right', message: 'Time exceeded, from router 1', note: '[Type 11](#code-time-exceeded). The source address reveals the first router.' },
		{ from: 'left', message: 'Echo request, TTL 2', note: 'Router 1 forwards it. Router 2 discards it.', stopped: true },
		{ from: 'right', message: 'Time exceeded, from router 2', note: '[Type 11](#code-time-exceeded) again. The second router is revealed.' },
		{ from: 'left', message: 'Echo request, TTL 3', note: 'This one reaches the destination.' },
		{ from: 'right', message: 'Echo reply, from the destination', note: '[Type 0](#code-echo-reply). The path is complete.' }
	]}
/>

### Finding the path MTU

A host sends packets with the [DF flag](/protocols/ipv4#code-df-don-t-fragment) set and lowers their size whenever a router reports that they are too large.

<SequenceDiagram
	caption="Path MTU discovery across a link that carries at most 1400 bytes."
	cites={[{ rfc: 1191, section: '3' }, { rfc: 1191, section: '4' }]}
	left="Host"
	right="Path to destination"
	steps={[
		{ from: 'left', message: '1500-byte packet, DF set', note: 'The next link carries only 1400 bytes, and the router may not fragment.', stopped: true },
		{ from: 'right', message: 'Destination unreachable, code 4', note: '[Type 3](#code-destination-unreachable), [code 4](#code-fragmentation-needed-and-df-set). The message gives the MTU of the next link: 1400.' },
		{ from: 'left', message: '1400-byte packet, DF set', note: 'It fits, so it arrives whole.' }
	]}
/>
