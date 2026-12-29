<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

An IPv4 packet is the payload of an Ethernet frame, and it carries the message of another protocol as its own payload. Each row opens the payload of the row above.

<NestingDiagram
	caption="A TCP segment in an IPv4 packet in an Ethernet frame. ICMP and UDP would take the same place as TCP."
	cites={[{ rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](#field-protocol) 6 says: the payload is a [TCP](/protocols/tcp) segment. 1 would be [ICMP](/protocols/icmp), and 17 [UDP](/protocols/udp).' },
		{ name: 'TCP header', layer: 'transport', header: 20 }
	]}
	data={{ label: 'Data', size: 1460 }}
/>

### Size limits

| Limit                                | Value         | Source                                          |
| ------------------------------------ | ------------- | ----------------------------------------------- |
| Largest possible packet              | 65,535 bytes  | <Cite rfc={791} section="3.1" />                |
| Smallest size every host must accept | 576 bytes     | <Cite rfc={1122} section="3.3.2" page={56} />   |
| Largest packet on Ethernet           | 1500 bytes    | <Cite rfc={894} page={1} />                     |
| Time to wait for missing fragments   | 60 to 120 s   | <Cite rfc={1122} section="3.3.2" page={57} />   |
