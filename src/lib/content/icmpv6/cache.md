<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Unlike an ARP entry, a neighbor entry goes through states, and the device checks an old one only when it needs it.

<SequenceDiagram
	caption="A neighbor that answers again after a quiet period. The label shows the state of the host’s cache entry."
	cites={[{ rfc: 4861, section: '7.3.2' }, { rfc: 4861, section: '7.3.3' }, { rfc: 4861, section: '10' }]}
	left="Host"
	right="Neighbor"
	stateLabel="The cache entry is now in state"
	steps={[
		{ from: 'left', message: 'IPv6 packet', note: 'The entry was stale. The host uses it anyway and waits 5 seconds for a sign of life.', states: ['DELAY'] },
		{ from: 'left', message: '[Neighbor solicitation](#code-neighbor-solicitation), sent only to the neighbor', note: 'No sign came. The host asks up to 3 times, 1 second apart.', states: ['PROBE'] },
		{ from: 'right', message: '[Neighbor advertisement](#code-neighbor-advertisement), [solicited](#code-s-solicited)', note: 'The neighbor is there. Without an answer, the host would delete the entry.', states: ['REACHABLE'] }
	]}
/>

### The neighbor cache

Each device remembers its neighbors in a table like the ARP cache. Every entry is in one of five states. <Cite rfc={4861} section="7.3.2" />

| State      | Meaning |
| ---------- | ---------------------------------------------------------------------- |
| INCOMPLETE | The question was sent and nobody has answered yet |
| REACHABLE  | The neighbor confirmed recently that it is there |
| STALE      | The confirmation is old. Nothing happens until there is a packet to send |
| DELAY      | A packet was sent. Waiting up to 5 seconds for a confirmation |
| PROBE      | Asking the neighbor directly, up to 3 times |

An entry stays REACHABLE for about 30 seconds by default. <Cite rfc={4861} section="10" /> A program can confirm it as well: if TCP receives an acknowledgment, the neighbor must be working.
