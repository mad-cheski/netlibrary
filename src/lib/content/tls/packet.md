<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

A TLS record is the payload of a TCP connection, and it carries the data of another protocol, such as [HTTP](/protocols/http). Each row opens the payload of the row above.

<NestingDiagram
	caption="One record that fills a frame. Larger records are spread over several TCP segments. The 17 bytes at the end are the [inner type](#field-inner-type) and the [tag](#field-tag)."
	cites={[{ rfc: 9846, section: '5.2' }, { rfc: 5116, section: '5.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 6 says: the payload is a TCP segment.' },
		{ name: 'TCP header', layer: 'transport', header: 20, next: 'Destination port [443](/protocols/tcp#code-https) says: the data is for a server that speaks TLS.' },
		{ name: 'TLS header', layer: 'application', header: 5, trailer: 17, trailerName: 'Type, tag', next: '[Content type](#field-type) [23](#code-application-data) says: the payload is encrypted data.' }
	]}
	data={{ label: 'Encrypted data', size: 1438 }}
/>
