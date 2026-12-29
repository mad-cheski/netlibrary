<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

This is the whole path of a request for a web page: five protocols, one inside the other. Each row opens the payload of the row above.

<NestingDiagram
	caption="A request of 50 bytes over HTTPS becomes a frame of 130. The next diagram shows the 50 bytes. HTTP/3 uses UDP and QUIC instead of TCP."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9846, section: '5.2' }, { rfc: 9293, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 6 says: the payload is a TCP segment.' },
		{ name: 'TCP header', layer: 'transport', header: 20, next: 'Destination port [443](/protocols/tcp#code-https) says: the data is for a web server, over TLS.' },
		{ name: 'TLS header', layer: 'application', header: 5, trailer: 17, trailerName: 'Type, tag', next: '[Content type](/protocols/tls#field-type) [23](/protocols/tls#code-application-data) says: the payload is encrypted. Only the server can open it.' }
	]}
	data={{ label: 'HTTP request', size: 50 }}
/>
