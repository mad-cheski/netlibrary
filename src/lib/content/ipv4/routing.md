<script>
	import Cite from '#lib/components/Cite.svelte';
	import PathDiagram from '#lib/components/PathDiagram.svelte';
</script>

The IPv4 addresses stay the same from end to end. The MAC addresses change on every link, and the [time to live](#field-ttl) (TTL) drops at each router.

<PathDiagram
	packet
	caption="One packet crossing two routers. Highlighted values changed since the previous link."
	cites={[{ rfc: 791, section: '2.2' }, { rfc: 1812, section: '5.3.1' }]}
	devices={[
		{ name: 'Host A', note: '192.0.2.10' },
		{ name: 'Router 1', note: 'looks up 198.51.100.7, lowers TTL' },
		{ name: 'Router 2', note: 'looks up 198.51.100.7, lowers TTL' },
		{ name: 'Host B', note: '198.51.100.7' }
	]}
	links={[
		{ rows: [
			{ label: 'Source IP', value: '192.0.2.10' },
			{ label: 'Destination IP', value: '198.51.100.7' },
			{ label: 'TTL', value: '64' },
			{ label: 'Source MAC', value: '00-00-5E-00-53-10' },
			{ label: 'Destination MAC', value: '00-00-5E-00-53-01' }
		] },
		{ rows: [
			{ label: 'Source IP', value: '192.0.2.10' },
			{ label: 'Destination IP', value: '198.51.100.7' },
			{ label: 'TTL', value: '63', changes: true },
			{ label: 'Source MAC', value: '00-00-5E-00-53-02', changes: true },
			{ label: 'Destination MAC', value: '00-00-5E-00-53-03', changes: true }
		] },
		{ rows: [
			{ label: 'Source IP', value: '192.0.2.10' },
			{ label: 'Destination IP', value: '198.51.100.7' },
			{ label: 'TTL', value: '62', changes: true },
			{ label: 'Source MAC', value: '00-00-5E-00-53-04', changes: true },
			{ label: 'Destination MAC', value: '00-00-5E-00-53-07', changes: true }
		] }
	]}
/>

### Choosing the next hop

A router compares the destination address with every route it knows and keeps the most specific match. With routes for 198.51.0.0/16 and 198.51.100.0/24, a packet for 198.51.100.7 follows the second one, because 24 bits match instead of 16. <Cite rfc={1812} section="5.2.4.3" />
