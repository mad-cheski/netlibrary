<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import PathDiagram from '#lib/components/PathDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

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

### A secret that is never sent

To encrypt, both sides need the same key. But how do they agree on one if everybody can listen? Each side makes up a secret number, turns it into a public one and sends only that.

<SequenceDiagram
	caption="Known as the Diffie-Hellman exchange. The public numbers travel in the [key share](#code-key-share) extension."
	cites={[{ rfc: 9846, section: '4.3.8' }, { rfc: 9846, section: '7.4.2' }]}
	left="Browser"
	right="Server"
	stateLabel={['Browser, in private:', 'Server, in private:']}
	steps={[
		{ from: 'left', message: 'My public number is A', note: 'Everybody can see A.', states: ['secret a', 'secret b'] },
		{ from: 'right', message: 'My public number is B', note: 'Everybody can see B.', states: ['a and B make the key', 'b and A make the key'] }
	]}
/>

Each side combines its own secret with the public number of the other, and **both get the same key.** Someone who only saw A and B cannot calculate it. The numbers are new for every connection, so stealing the private key of the server later does not reveal old conversations. <Cite rfc={9846} section="4.3.8" /> <Cite rfc={9846} section="F.1" />

### The handshake

The browser guesses which kind of key share the server accepts and sends it right away. That is why one round trip is enough.

<SequenceDiagram
	caption="A TLS 1.3 handshake, slightly simplified. The server sends all its messages together. The label shows what others on the network see."
	cites={[{ rfc: 9846, section: '2' }]}
	left="Browser"
	right="Server"
	stateLabel="What others see:"
	steps={[
		{ from: 'left', message: '[ClientHello](#code-clienthello): I want www.example.com', note: 'With the [versions](#code-supported-versions) and [ciphers](#table-cipher-suites) it supports, and its [key share](#code-key-share).', states: ['readable by anyone'] },
		{ from: 'right', message: '[ServerHello](#code-serverhello): TLS 1.3, with this cipher', note: 'With its own key share. Now both sides can calculate the keys.', states: ['readable by anyone'] },
		{ from: 'right', message: '[Certificate](#code-certificate): I am www.example.com', note: '[CertificateVerify](#code-certificateverify) follows: a signature that proves it has the private key.', states: ['encrypted'] },
		{ from: 'right', message: '[Finished](#code-finished)', note: 'A check over every message so far. If someone changed one of them, it shows here.', states: ['encrypted'] },
		{ from: 'left', message: '[Finished](#code-finished)', note: 'The browser has checked the certificate and the signature, and sends its own check.', states: ['encrypted'] },
		{ from: 'left', message: '[Data](#code-application-data): GET /hello.txt', note: 'Sent right after, without waiting.', states: ['encrypted'] }
	]}
/>

### Why you can trust the certificate

You have never heard of this server, but your system knows a few authorities. The server sends every certificate between its own and one of them, and the browser checks each signature. <Cite rfc={9846} section="4.5.1" />

<PathDiagram
	caption="A chain of certificates. Each one vouches for the next."
	cites={[{ rfc: 5280, section: '3.2' }, { rfc: 5280, section: '6.1' }]}
	devices={[
		{ name: 'Root certificate', note: 'Already in your system or browser' },
		{ name: 'Intermediate certificate', note: 'Sent by the server' },
		{ name: 'Certificate of www.example.com', note: 'Sent by the server' }
	]}
	links={[
		{ rows: [{ label: 'The root signs', value: 'the intermediate' }] },
		{ rows: [{ label: 'The intermediate signs', value: 'www.example.com' }] }
	]}
/>

The browser accepts it only if **all** of this is true:

- every signature in the chain is right, up to a root it trusts <Cite rfc={5280} section="6.1.3" />
- today is inside the dates of every certificate <Cite rfc={5280} section="6.1" />
- the name in the certificate is the name you asked for <Cite rfc={9525} section="6.3" />

### When the certificate is wrong

<SequenceDiagram
	caption="The client ends the connection before it sends any data. Browsers show a warning page."
	cites={[{ rfc: 9846, section: '6.2' }, { rfc: 9846, section: 'C.2' }]}
	left="Browser"
	right="Server"
	steps={[
		{ from: 'left', message: '[ClientHello](#code-clienthello): I want www.example.com', note: 'The same start as always.' },
		{ from: 'right', message: '[Certificate](#code-certificate), signed by itself', note: 'A test server, or an attacker in the middle. They look the same.' },
		{ from: 'left', message: 'Alert 48: [unknown_ca](#code-unknown-ca)', note: 'No trusted root vouches for it.' }
	]}
/>

### Coming back

After the first connection, the server can give the browser a ticket. With it, the next handshake needs no certificate. <Cite rfc={9846} section="2.2" />

<SequenceDiagram
	caption="Early data saves another round trip, but an attacker can copy it and send it again. It is only safe for requests that can be repeated."
	cites={[{ rfc: 9846, section: '2.2' }, { rfc: 9846, section: '2.3' }, { rfc: 9846, section: '8' }]}
	left="Browser"
	right="Server"
	steps={[
		{ from: 'right', message: '[NewSessionTicket](#code-newsessionticket)', note: 'At the end of the first handshake, or later. Valid for 7 days at most.' },
		{ from: 'left', message: '[ClientHello](#code-clienthello) with the [ticket](#code-pre-shared-key)', note: 'Some time later. It may already include a request, as [early data](#code-early-data).' },
		{ from: 'right', message: '[ServerHello](#code-serverhello), [Finished](#code-finished)', note: 'The ticket was enough to recognize each other.' }
	]}
/>
