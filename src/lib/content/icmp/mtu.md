<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

A host sends packets with the [DF flag](/protocols/ipv4#code-df-don-t-fragment) set and lowers their size whenever a router reports that they are too large.

<SequenceDiagram
	caption="Path MTU discovery across a link that carries at most 1400 bytes."
	cites={[{ rfc: 1191, section: '3' }, { rfc: 1191, section: '4' }]}
	left="Host"
	right="Path to destination"
	steps={[
		{ from: 'left', message: '1500-byte packet, DF set', note: 'The next link carries only 1400 bytes, and the router may not fragment.', stopped: true },
		{ from: 'right', message: 'Destination unreachable, code 4', note: '[Type 3](#code-destination-unreachable), [code 4](#code-fragmentation-needed-and-df-set). The message gives the MTU of the next link: 1400.' },
		{ from: 'left', message: '1400-byte packet, DF set', note: 'It fits, so it arrives whole.' }
	]}
/>
