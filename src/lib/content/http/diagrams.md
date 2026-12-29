<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
	import TextMessageDiagram from '#lib/components/TextMessageDiagram.svelte';
</script>

### Inside the packet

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

### A request

In HTTP/1.1, a message is text that you can read. Every line ends with two invisible bytes, CR and LF. <Cite rfc={9112} section="2.1" />

<TextMessageDiagram
	caption="The request of the diagram above. 50 bytes, with the two at the end of each line."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9112, section: '3' }]}
	lines={[
		{ text: 'GET /hello.txt HTTP/1.1', note: 'The [method](#table-methods), the path and the version.' },
		{ text: 'Host: www.example.com', note: 'The [site](#code-host). One server can have many.' },
		{ note: 'End of the headers. Without it, the server keeps waiting.' }
	]}
/>

### The answer

<TextMessageDiagram
	caption="The structure is the same. Only the first line is different."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9112, section: '4' }, { rfc: 9110, section: '3.9' }]}
	lines={[
		{ text: 'HTTP/1.1 200 OK', note: 'The version and the [status code](#table-status-codes). Programs read the number and ignore the text.' },
		{ text: 'Content-Type: text/plain', note: 'The [format](#code-content-type) of the content.' },
		{ text: 'Content-Length: 14', note: 'The [size](#code-content-length) of the content. This is how the client knows where it ends.' },
		{ text: 'ETag: "v1"', note: 'The [version](#code-etag) of the content, for the next time.' },
		{ note: 'End of the headers. The content follows.' },
		{ text: 'Hello, world!', note: 'The content. 13 characters and a line break.' }
	]}
/>

### Before the first byte

Before the request can leave, other protocols have to do their part. On a first visit, each one usually costs a trip to the other side and back.

<EncapsulationDiagram
	caption="The first request to a new site over HTTPS. Not to scale."
	cites={[{ rfc: 9110, section: '4.3.2' }, { rfc: 9293, section: '3.5' }, { rfc: 9846, section: '2' }]}
	parts={[
		{ label: 'DNS', size: '1 round trip', layer: 'application' },
		{ label: 'TCP', size: '1 round trip', layer: 'transport' },
		{ label: 'TLS', size: '1 round trip', layer: 'application' },
		{ label: 'HTTP', size: '1 round trip, then the content', layer: 'application', grow: 1.6 }
	]}
/>

- **[DNS](/protocols/dns):** which address does www.example.com have? More trips if the resolver does not know.
- **[TCP](/protocols/tcp#diagrams):** the three-way handshake opens the connection.
- **[TLS](/protocols/tls#diagrams):** keys and certificate.
- **HTTP:** finally, the request.

The next request to the same site skips the first three, because the connection stays open. <Cite rfc={9112} section="9.3" />

### Asking again

The browser has a copy from yesterday. Is it still good? It asks without downloading everything again.

<SequenceDiagram
	caption="A conditional request. The answer has no content, so it is tiny."
	cites={[{ rfc: 9110, section: '13.1.2' }, { rfc: 9110, section: '15.4.5' }, { rfc: 9111, section: '4.3' }]}
	left="Browser"
	right="Server"
	steps={[
		{ from: 'left', message: 'GET /logo.png', note: '[If-None-Match](#code-if-none-match): "v1". My copy is this version.' },
		{ from: 'right', message: '[304 Not Modified](#code-not-modified)', note: 'Use your copy. If it had changed, this would be a [200](#code-ok) with the new image.' }
	]}
/>

### Many files at once

A page needs dozens of files. In HTTP/1.1, the answers on a connection come one after the other, and a slow one holds up the rest. <Cite rfc={9112} section="9.3.2" /> Browsers open several connections to get around that. <Cite rfc={9112} section="9.4" />

<EncapsulationDiagram
	caption="HTTP/1.1, one connection. The small file waits for the large one."
	cites={[{ rfc: 9112, section: '9.3.2' }]}
	parts={[
		{ label: 'Large image', size: 'answer 1', layer: 'application', grow: 4 },
		{ label: 'Style sheet', size: 'answer 2' }
	]}
/>

HTTP/2 cuts the answers into [frames](#header) and mixes them. The [stream identifier](#field-stream) says which request each piece belongs to. <Cite rfc={9113} section="4.1" />

<EncapsulationDiagram
	caption="HTTP/2, one connection. The small file arrives first, even though it was requested second."
	cites={[{ rfc: 9113, section: '1' }, { rfc: 9113, section: '5' }]}
	parts={[
		{ label: 'Image', size: 'stream 1', layer: 'application' },
		{ label: 'Style', size: 'stream 3' },
		{ label: 'Image', size: 'stream 1', layer: 'application' },
		{ label: 'Style', size: 'stream 3' },
		{ label: 'Image', size: 'stream 1', layer: 'application', grow: 1.6 }
	]}
/>

One problem remains. TCP delivers everything in order, so a single lost packet stops **all** streams until it is sent again. HTTP/3 solves that with QUIC, which knows about streams: only the ones that lost something have to wait. <Cite rfc={9114} section="1.1" /> <Cite rfc={9000} section="2" />
