<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Routers do not forward broadcasts. A **relay agent**, normally part of the router, passes the messages on.

<SequenceDiagram
	caption="The relay agent writes its own address in the message, and the server answers to it."
	cites={[{ rfc: 1542, section: '4' }, { rfc: 1542, section: '4.1.1' }, { rfc: 2131, section: '4.1' }]}
	left="Relay agent"
	right="Distant DHCP server"
	steps={[
		{ from: 'left', message: '[DISCOVER](#code-discover), relay agent 198.51.100.1', note: 'It received the broadcast of a device and put its own address in [giaddr](#field-giaddr).' },
		{ from: 'right', message: '[OFFER](#code-offer): 198.51.100.20', note: 'giaddr told the server which network the device is on. The relay agent delivers the offer.' }
	]}
/>
