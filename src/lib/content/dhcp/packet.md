<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

A DHCP message is the payload of a UDP datagram, even when the device has no address yet: the IPv4 header is there, with 0.0.0.0 as the source. Each row opens the payload of the row above.

<NestingDiagram
	caption="The first message of a new device. A message has at least 300 bytes, so the options are filled up with zeros."
	cites={[{ rfc: 2131, section: '2' }, { rfc: 2131, section: '4.1' }, { rfc: 1542, section: '2.1' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 17 says: the payload is a UDP datagram.' },
		{ name: 'UDP header', layer: 'transport', header: 8, next: 'Destination port [67](/protocols/udp#code-dhcp) says: the data is for a DHCP server.' },
		{ name: 'DHCP fixed part', layer: 'application', header: 240, next: 'The [magic cookie](#field-cookie) says: options follow. [Option 53](#code-message-type) gives the type of the message.' }
	]}
	data={{ label: 'Options', size: 60 }}
/>
