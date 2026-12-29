<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


Every server does the same three things: it reserves a port, waits, and answers whoever arrives. This one only repeats what it hears, so you can see the connection itself, without a protocol on top.

<SequenceDiagram
	caption="One client that sends one line."
	cites={[{ rfc: 9293, section: '3.5' }, { rfc: 9293, section: '3.6' }]}
	left="echo_client"
	right="echo_server"
	steps={[
		{ from: 'left', message: 'SYN', note: 'connect(). The server has been waiting since listen().' },
		{ from: 'right', message: 'SYN ACK', note: 'The system of the server answers on its own. accept() then gives the program the new connection.' },
		{ from: 'left', message: '“hello”', note: 'Six bytes: five letters and the end of the line.' },
		{ from: 'right', message: '“hello”', note: 'The server sends back what it read.' },
		{ from: 'left', message: 'FIN', note: 'You close the input, and the client calls close(). The server waits for the next client.' }
	]}
/>
