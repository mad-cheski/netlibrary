<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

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

### Version numbers

| Where                                 | What TLS 1.3 writes there |
| ------------------------------------- | ------------------------- |
| Record header                         | 0x0303, meaning TLS 1.2. In the first message often 0x0301 |
| Version field of the ClientHello      | 0x0303, meaning TLS 1.2 |
| Supported versions extension          | 0x0304, the real one |

This looks like a mistake, but it is on purpose. Many devices refused connections with a number they did not know, so TLS 1.3 dresses up as TLS 1.2. <Cite rfc={9846} section="E.4" /> When you analyze traffic, only the extension tells the truth.

### TLS over UDP

[QUIC](/protocols/http#code-http-3), the transport of HTTP/3, uses the same TLS 1.3 handshake, but not the records. It encrypts its own packets with the keys that the handshake gives.
