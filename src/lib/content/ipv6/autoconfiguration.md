<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

A device joins a network and configures itself, with no server involved.

<SequenceDiagram
	caption="Stateless address autoconfiguration. The device tests every address before it uses it."
	cites={[{ rfc: 4862, section: '4' }, { rfc: 4862, section: '5.4' }, { rfc: 4861, section: '6.3.7' }]}
	left="New device"
	right="Local network"
	steps={[
		{ from: 'left', message: 'Is anyone using fe80::10?', note: 'A [neighbor solicitation](/protocols/icmpv6#code-neighbor-solicitation). Nobody answers, so the device keeps this [link-local address](#code-link-local).' },
		{ from: 'left', message: '[Router solicitation](/protocols/icmpv6#code-router-solicitation)', note: 'Sent to ff02::2, the group of all routers.' },
		{ from: 'right', message: '[Router advertisement](/protocols/icmpv6#code-router-advertisement): 2001:db8:0:1::/64', note: 'The router announces the prefix of this network.' },
		{ from: 'left', message: 'Is anyone using 2001:db8:0:1::10?', note: 'Prefix plus the device’s own identifier. Nobody answers, so the address is ready.' }
	]}
/>
