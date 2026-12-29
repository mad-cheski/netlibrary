<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Three segments, known as the **three-way handshake**. The labels at each side show its [state](#table-connection-states) after the step. Pick a flag or a state to read what it means.

<SequenceDiagram
	caption="Each side announces its starting number, and the other confirms it by asking for the next one."
	cites={[{ rfc: 9293, section: '3.5' }]}
	left="Client"
	right="Server"
	steps={[
		{ from: 'left', message: '[SYN](#code-syn-alone), sequence 100', note: 'I want to connect. My numbers start at 100.', states: ['[SYN-SENT](#code-syn-sent)', '[SYN-RECEIVED](#code-syn-received)'] },
		{ from: 'right', message: '[SYN + ACK](#code-syn-and-ack), sequence 300, acknowledgment 101', note: 'Accepted. My numbers start at 300, and I expect your byte 101.', states: ['[ESTABLISHED](#code-established)', '[SYN-RECEIVED](#code-syn-received)'] },
		{ from: 'left', message: '[ACK](#code-ack-alone), sequence 101, acknowledgment 301', note: 'I expect your byte 301. Data can flow now.', states: ['[ESTABLISHED](#code-established)', '[ESTABLISHED](#code-established)'] }
	]}
/>

### Why the numbers do not start at zero

The starting number changes with time and includes a secret, so that old segments are not mistaken for new ones and an outsider cannot guess it. <Cite rfc={9293} section="3.4.1" />

### When the port is closed

<SequenceDiagram
	caption="A refused connection. Unlike UDP, TCP has its own way to say no."
	cites={[{ rfc: 9293, section: '3.10.7.1' }, { rfc: 9293, section: '3.5.3' }]}
	left="Client"
	right="Host"
	steps={[
		{ from: 'left', message: '[SYN](#code-syn-alone) to port 9999', note: 'No program listens there.', states: ['[SYN-SENT](#code-syn-sent)', 'CLOSED'] },
		{ from: 'right', message: '[RST + ACK](#code-rst-and-ack)', note: 'The program sees “connection refused”.', states: ['CLOSED', 'CLOSED'] }
	]}
/>
