<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import TypeFieldDiagram from '#lib/components/TypeFieldDiagram.svelte';
</script>

### Inside the frame

Ethernet is the outermost layer here. It puts a header in front of an IPv4 packet and a check at the end, and treats everything in between as plain data. Each row opens the payload of the row above.

<NestingDiagram
	caption="A full frame that carries IPv4. FCS is the [frame check sequence](#field-fcs). Widths are not to scale."
	cites={[{ rfc: 894, page: 1 }, { rfc: 1042, page: 7 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 6 says: the payload is a TCP segment.' }
	]}
	data={{ label: 'Payload of IPv4', size: 1480 }}
/>

### Reading the type or length

Two frame formats share the same network, and both start with the two MAC addresses. The receiver skips those 12 bytes and reads the next two as one number. That number tells it which format the frame uses and what to do with the rest.

<TypeFieldDiagram
	caption="What the receiver does with three different values."
	cites={[{ rfc: 9542, section: '3' }, { rfc: 1122, section: '2.3.3', page: 25 }, { rfc: 1042, page: 3 }]}
	examples={[
		{
			value: 0x0800,
			then: '[0x0800](#code-ipv4) is the EtherType of IPv4, so it hands the rest of the frame to IPv4.',
			next: [{ label: 'IPv4 packet', layer: 'internet' }]
		},
		{
			value: 0x6000,
			then: 'Also an EtherType, but this receiver does not know the protocol. It cannot tell what the rest means, so it ignores the frame.',
			next: [{ label: 'Unknown protocol' }]
		},
		{
			value: 0x0054,
			then: 'It takes the next 84 bytes as data. The number did not name a protocol, so it looks for the name in the LLC header, at the start of the data.',
			next: [{ label: 'LLC header', layer: 'link' }, { label: 'Data' }]
		}
	]}
/>
