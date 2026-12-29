<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

A host wants to use 192.0.2.10 and must first make sure that it is free.

<SequenceDiagram
	caption="Probing for a free address, then announcing it."
	cites={[{ rfc: 5227, section: '2.1' }, { rfc: 5227, section: '2.3' }]}
	left="New host"
	right="Local network"
	steps={[
		{ from: 'left', message: '[Probe](#code-arp-probe): who has 192.0.2.10?', note: 'Sent 3 times. The sender IP is 0.0.0.0, so nobody caches an address that is not confirmed.' },
		{ from: 'left', message: '[Announcement](#code-arp-announcement): 192.0.2.10 is mine', note: 'Nobody objected. Sent twice, so that other hosts replace any old entry.' }
	]}
/>

### How long to wait

Before using an address, a host sends 3 probes, 1 to 2 seconds apart. If nobody claims the address, the host sends 2 announcements, 2 seconds apart. <Cite rfc={5227} section="1.1" />
