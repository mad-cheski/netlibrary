<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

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

### When an error must not be sent

An error about an error could go back and forth forever, and an error about a broadcast could make every host on a network answer at once. For that reason, no ICMP error is sent in response to: <Cite rfc={1122} section="3.2.2" page={39} />

- another ICMP error
- a packet sent to a broadcast or multicast address
- a fragment other than the first
- a packet whose source address does not identify a single host

Routers follow the same limits.
