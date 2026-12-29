<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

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
