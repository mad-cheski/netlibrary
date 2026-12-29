<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

The router a device uses is not always the best one for every destination. When it knows a better one on the same link, it says so.

<SequenceDiagram
	caption="A redirect. The first packet is still delivered."
	cites={[{ rfc: 4861, section: '8' }, { rfc: 4861, section: '4.5' }]}
	left="Host"
	right="Router 1"
	steps={[
		{ from: 'left', message: 'Packet for 2001:db8:0:2::7', note: 'Router 1 forwards it through router 2, on the same link as the host.' },
		{ from: 'right', message: '[Redirect](#code-redirect): use router 2', note: 'The host sends its next packets for this destination straight to router 2.' }
	]}
/>
