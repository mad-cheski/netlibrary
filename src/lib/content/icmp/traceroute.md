<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Traceroute finds the routers on a path by making packets expire on purpose. This version uses echo requests. Others send UDP packets instead.

<SequenceDiagram
	caption="Each packet gets one hop further than the last."
	cites={[{ rfc: 1812, section: '5.3.1' }, { rfc: 792, page: 6 }]}
	left="Host"
	right="Path to destination"
	steps={[
		{ from: 'left', message: 'Echo request, TTL 1', note: 'Router 1 lowers the [TTL](/protocols/ipv4#field-ttl) to 0 and discards the packet.', stopped: true },
		{ from: 'right', message: 'Time exceeded, from router 1', note: '[Type 11](#code-time-exceeded). The source address reveals the first router.' },
		{ from: 'left', message: 'Echo request, TTL 2', note: 'Router 1 forwards it. Router 2 discards it.', stopped: true },
		{ from: 'right', message: 'Time exceeded, from router 2', note: '[Type 11](#code-time-exceeded) again. The second router is revealed.' },
		{ from: 'left', message: 'Echo request, TTL 3', note: 'This one reaches the destination.' },
		{ from: 'right', message: 'Echo reply, from the destination', note: '[Type 0](#code-echo-reply). The path is complete.' }
	]}
/>
