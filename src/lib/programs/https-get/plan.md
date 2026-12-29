<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


TLS sits between TCP and HTTP. Once the channel is open, the program writes the same text as before. Encryption needs a library, and in C that means a lot of preparation. Node.js already comes with one, so this program is in JavaScript.

<SequenceDiagram
	caption="The TLS handshake comes between the TCP connection and the request."
	cites={[{ rfc: 9846, section: '2' }, { rfc: 9112, section: '2.1' }]}
	left="Your program"
	right="Web server"
	steps={[
		{ from: 'left', message: 'ClientHello', note: 'The name of the site, half of the [key exchange](/protocols/tls#secret) and the options we accept.' },
		{ from: 'right', message: 'ServerHello, certificate, Finished', note: 'The other half and the [certificate](/protocols/tls#certificate), already encrypted.' },
		{ from: 'left', message: 'Finished', note: 'The certificate is right, so the channel is open: secureConnect.' },
		{ from: 'left', message: 'GET / HTTP/1.1', note: 'The same request as without TLS. On the network, it looks like random bytes.' },
		{ from: 'right', message: 'HTTP/1.1 200 OK', note: 'The answer, encrypted as well.' }
	]}
/>
