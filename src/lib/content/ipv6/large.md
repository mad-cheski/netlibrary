<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

A router never splits an IPv6 packet. It discards the packet and reports the size that fits.

<SequenceDiagram
	caption="Path MTU discovery across a link that carries at most 1400 bytes."
	cites={[{ rfc: 8201, section: '3' }, { rfc: 4443, section: '3.2' }]}
	left="Host"
	right="Path to destination"
	steps={[
		{ from: 'left', message: '1500-byte packet', note: 'The next link carries only 1400 bytes.', stopped: true },
		{ from: 'right', message: 'Packet too big, MTU 1400', note: 'An ICMPv6 message, [type 2](/protocols/icmpv6#code-packet-too-big), from the router.' },
		{ from: 'left', message: '1400-byte packet', note: 'It fits, so it arrives whole.' }
	]}
/>

### The fragment header

If the sender cannot make its packets smaller, it splits them itself. It adds an 8-byte fragment header to each piece. This header comes after the IPv6 header and after any headers that routers must read. It has the fields that IPv4 keeps in every packet: a fragment offset in units of 8 bytes, a “more fragments” flag and an identification, which grows from 16 to 32 bits.
