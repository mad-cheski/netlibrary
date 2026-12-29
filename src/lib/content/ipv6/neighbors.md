<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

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

### Protection against distant senders

Neighbor solicitations and advertisements are sent with a hop limit of 255, and receivers discard any other value. A packet that crossed a router would arrive with less, so nobody outside the link can forge one. <Cite rfc={4861} section="7.1.1" />
