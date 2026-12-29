<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


A browser hides a simple conversation: you open a connection, send a few lines of text, and text comes back. This program does the same in about 100 lines, without a library.

<SequenceDiagram
	caption="Each step of the program, and what it puts on the network."
	cites={[{ rfc: 9293, section: '3.5' }, { rfc: 9112, section: '2.1' }, { rfc: 9112, section: '9.6' }]}
	left="Your program"
	right="Web server"
	steps={[
		{ from: 'left', message: 'SYN', note: 'connect() starts the [TCP handshake](/protocols/tcp#opening).' },
		{ from: 'right', message: 'SYN ACK', note: 'The server accepts. The system confirms it, and connect() returns.' },
		{ from: 'left', message: 'GET /hello.txt HTTP/1.1', note: 'send() hands over the [request](/protocols/http#messages).' },
		{ from: 'right', message: 'HTTP/1.1 200 OK', note: 'The headers and the page arrive, in one or many pieces. recv() returns each one.' },
		{ from: 'right', message: 'FIN', note: 'The server has sent everything and closes. recv() returns zero.' }
	]}
/>

Before the first packet to the server, the system also asks [DNS](/protocols/dns) for its address.
