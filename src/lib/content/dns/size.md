<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="A long reply moves from UDP to TCP."
	cites={[{ rfc: 1035, section: '4.2.1' }, { rfc: 1035, section: '4.2.2' }, { rfc: 7766, section: '5' }]}
	left="Client"
	right="Server"
	steps={[
		{ from: 'left', message: 'Question over UDP', note: 'Most lookups need nothing more.' },
		{ from: 'right', message: 'Reply with [TC](#code-tc-truncated) set', note: 'Truncated: the whole reply does not fit in one datagram.' },
		{ from: 'left', message: 'The same question over TCP', note: 'Also to [port 53](#code-dns-over-tcp).' },
		{ from: 'right', message: 'The full reply', note: 'TCP allows up to 65,535 bytes. Two extra bytes in front give the length of the message.' }
	]}
/>

### Larger messages with EDNS

The limit of 512 bytes became too small. With **EDNS**, the client adds a special record that says how many bytes it can receive over UDP. The size should not be so large that the packet is split into fragments, because those often get lost. <Cite rfc={6891} section="6.2.3" />
