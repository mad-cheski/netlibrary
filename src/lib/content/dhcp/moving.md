<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

A laptop remembers the address it had at home and asks for it at the office.

<SequenceDiagram
	caption="The address does not belong to this network, so the server refuses it."
	cites={[{ rfc: 2131, section: '3.2' }, { rfc: 2131, section: '4.3.2' }]}
	left="Laptop"
	right="Office server"
	steps={[
		{ from: 'left', message: '[REQUEST](#code-request): may I use 192.0.2.10 again?', note: 'It skips the first two messages, because it remembers an address.', states: ['[REBOOTING](#code-rebooting)'] },
		{ from: 'right', message: '[NAK](#code-nak): no', note: 'The address is wrong for this network. The laptop starts again with DISCOVER.', states: ['[INIT](#code-init)'] }
	]}
/>
