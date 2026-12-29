<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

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

### How much fits

An Ethernet frame carries an IP packet of at most 1500 bytes. This limit is called the **MTU**, or maximum transmission unit. The payload also has a minimum of 46 bytes, and shorter packets are padded with zeros. <Cite rfc={894} page={1} />
