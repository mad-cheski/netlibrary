<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Each direction is closed on its own, so there are two FINs.

<SequenceDiagram
	caption="A normal close. Here the client finishes first, but the server could as well."
	cites={[{ rfc: 9293, section: '3.6' }]}
	left="Client"
	right="Server"
	steps={[
		{ from: 'left', message: '[FIN + ACK](#code-fin-and-ack), sequence 100, acknowledgment 300', note: 'I have nothing more to send.', states: ['[FIN-WAIT-1](#code-fin-wait-1)', '[CLOSE-WAIT](#code-close-wait)'] },
		{ from: 'right', message: 'ACK 101', note: 'Understood. The server can still send data.', states: ['[FIN-WAIT-2](#code-fin-wait-2)', '[CLOSE-WAIT](#code-close-wait)'] },
		{ from: 'right', message: '[FIN + ACK](#code-fin-and-ack), sequence 300, acknowledgment 101', note: 'Now the server has finished too.', states: ['[TIME-WAIT](#code-time-wait)', '[LAST-ACK](#code-last-ack)'] },
		{ from: 'left', message: 'ACK 301', note: 'The server forgets the connection. The client waits, in case this ACK is lost and the FIN comes again.', states: ['[TIME-WAIT](#code-time-wait)', 'CLOSED'] }
	]}
/>

### Why TIME-WAIT exists

The side that closes first keeps the connection for twice the **maximum segment lifetime**, which the RFC sets at 2 minutes. <Cite rfc={9293} section="3.4.2" /> It has two reasons: its last ACK may be lost, and late segments must not end up in a new connection between the same ports.
