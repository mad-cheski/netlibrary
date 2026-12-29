<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

After the first connection, the server can give the browser a ticket. With it, the next handshake needs no certificate.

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
