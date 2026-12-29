<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

A TCP segment is the payload of an IP packet. Each row opens the payload of the row above.

<NestingDiagram
	caption="A full segment without options. 1460 bytes is the most that fits in one frame over IPv4."
	cites={[{ rfc: 9293, section: '3.1' }, { rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 6 says: the payload is a TCP segment.' },
		{ name: 'TCP header', layer: 'transport', header: 20, next: 'The [destination port](#field-destination-port) says which program gets the data. The [data offset](#field-data-offset) says where the data starts.' }
	]}
	data={{ label: 'Data', size: 1460 }}
/>

### Opening a connection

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

### When a segment is lost

The sender has five segments of 1000 bytes. The second one disappears.

<SequenceDiagram
	caption="Fast retransmit. Three repeated acknowledgments tell the sender what is missing before its timer runs out."
	cites={[{ rfc: 5681, section: '3.2' }, { rfc: 9293, section: '3.4' }]}
	left="Sender"
	right="Receiver"
	steps={[
		{ from: 'left', message: 'Bytes 101 to 1100', note: 'The first segment arrives.' },
		{ from: 'right', message: 'ACK 1101', note: 'I have everything before 1101.' },
		{ from: 'left', message: 'Bytes 1101 to 2100', note: 'Lost on the way.', stopped: true },
		{ from: 'left', message: 'Bytes 2101 to 5100, in three segments', note: 'They arrive. The receiver keeps them, but there is a gap before them.' },
		{ from: 'right', message: 'ACK 1101, three times', note: 'One for each segment that arrived: I am still waiting for 1101.' },
		{ from: 'left', message: 'Bytes 1101 to 2100 again', note: 'The gap is filled.' },
		{ from: 'right', message: 'ACK 5101', note: 'One acknowledgment confirms everything at once.' }
	]}
/>

If too few segments follow the lost one, there are not enough repeated acknowledgments. The sender then waits for its timer.

### The window

The receiver announces a [window](#field-window) of 4000 bytes, and its last acknowledgment was 1101. The sender can have at most 4000 bytes on the way.

<EncapsulationDiagram
	caption="The stream as the sender sees it. The two middle parts are the window. Each new acknowledgment moves the window to the right."
	cites={[{ rfc: 9293, section: '3.4' }, { rfc: 9293, section: '3.8.6' }]}
	parts={[
		{ label: 'Up to 1100', size: 'confirmed', grow: 1.1 },
		{ label: '1101 to 3100', size: 'sent, not confirmed yet', layer: 'transport', grow: 2 },
		{ label: '3101 to 5100', size: 'may be sent now', layer: 'transport', grow: 2 },
		{ label: 'From 5101', size: 'must wait', grow: 1.1 }
	]}
/>

### Closing a connection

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
