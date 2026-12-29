<script>
	import FragmentDiagram from '#lib/components/FragmentDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import PathDiagram from '#lib/components/PathDiagram.svelte';
</script>

### Inside the frame

An IPv4 packet is the payload of an Ethernet frame, and it carries the message of another protocol as its own payload. Each row opens the payload of the row above.

<NestingDiagram
	caption="A TCP segment in an IPv4 packet in an Ethernet frame. ICMP and UDP would take the same place as TCP."
	cites={[{ rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](#field-protocol) 6 says: the payload is a [TCP](/protocols/tcp) segment. 1 would be [ICMP](/protocols/icmp), and 17 [UDP](/protocols/udp).' },
		{ name: 'TCP header', layer: 'transport', header: 20 }
	]}
	data={{ label: 'Data', size: 1460 }}
/>

### From one network to another

The IPv4 addresses stay the same from end to end. The MAC addresses change on every link, and the [time to live](#field-ttl) (TTL) drops at each router.

<PathDiagram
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

### Fragmentation

When a packet is too large for the next link and the [DF flag](#code-df-don-t-fragment) is 0, the router splits it. Each fragment is a complete IPv4 packet with its own header. Only the destination puts the pieces back together.

<FragmentDiagram
	totalLength={4000}
	mtu={1500}
	caption="A 4000-byte packet split for Ethernet. The [offset](#field-fragment-offset) counts units of 8 bytes: 185 × 8 = 1480. [MF](#code-mf-more-fragments) is 0 only in the last fragment."
	cites={[{ rfc: 791, section: '3.2' }, { rfc: 791, section: '2.3' }]}
/>
