<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

A UDP datagram is the payload of an IP packet. Each row opens the payload of the row above.

<NestingDiagram
	caption="1472 bytes is the most that fits in one frame over IPv4."
	cites={[{ rfc: 768, page: 3 }, { rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 17 says: the payload is a UDP datagram.' },
		{ name: 'UDP header', layer: 'transport', header: 8, next: 'The [destination port](#field-destination-port) says which program gets the data.' }
	]}
	data={{ label: 'Data', size: 1472 }}
/>

### A question and an answer

<SequenceDiagram
	caption="A DNS lookup. The reply swaps the two ports."
	cites={[{ rfc: 768, page: 1 }, { rfc: 1035, section: '4.2.1' }]}
	left="Client, port 50000"
	right="DNS server, port 53"
	steps={[
		{ from: 'left', message: 'From port 50000 to [port 53](#code-dns)', note: 'What is the address of example.com? The client picked port 50000, a [dynamic port](#code-dynamic-ports), for this question.' },
		{ from: 'right', message: 'From port 53 to port 50000', note: 'The answer. The port tells the client’s host which program is waiting for it.' }
	]}
/>

### When a datagram is lost

UDP does nothing about it. The program has to notice and decide.

<SequenceDiagram
	caption="The program sets its own timer and sends the question again."
	cites={[{ rfc: 1122, section: '4.1.1', page: 77 }, { rfc: 1035, section: '4.2.1' }]}
	left="Client"
	right="Server"
	steps={[
		{ from: 'left', message: 'Question', note: 'Lost on the way. Neither side is told.', stopped: true },
		{ from: 'left', message: 'The same question again', note: 'The program waited a few seconds and got no answer.' },
		{ from: 'right', message: 'Answer', note: 'If only the answer had been lost, the server would now be answering twice.' }
	]}
/>

### When nobody is listening

<SequenceDiagram
	caption="The report comes from ICMP, not from UDP."
	cites={[{ rfc: 1122, section: '4.1.3.1', page: 77 }, { rfc: 1122, section: '4.1.3.3', page: 78 }]}
	left="Client"
	right="Host"
	steps={[
		{ from: 'left', message: 'Datagram to port 9999', note: 'It reaches the host, but no program uses that port.' },
		{ from: 'right', message: 'ICMP: [port unreachable](/protocols/icmp#code-port-unreachable)', note: 'Many firewalls drop this message, so the client may hear nothing at all.' }
	]}
/>
