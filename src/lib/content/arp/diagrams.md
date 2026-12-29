<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the frame

An ARP packet is the payload of an Ethernet frame. It is not inside an IPv4 packet: it sits in the place where the IPv4 packet would be. That is why routers do not forward it.

<NestingDiagram
	caption="ARP over Ethernet. A payload has at least 46 bytes, so Ethernet fills the space after the 28 bytes of ARP."
	cites={[{ rfc: 826 }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0806](/protocols/ethernet#code-arp) says: the payload is an ARP packet.' },
		{ name: 'ARP packet', layer: 'link', header: 28, next: '[Operation](#field-operation) says whether it is a request or a reply.' }
	]}
	data={{ label: 'Padding', size: 18 }}
/>

### Finding a MAC address

Host 192.0.2.10 wants to send a packet to its router, 192.0.2.1, and its cache is empty.

<SequenceDiagram
	caption="One request and one reply. Both sides end up with a cache entry."
	cites={[{ rfc: 826 }]}
	left="Host 192.0.2.10"
	right="Router 192.0.2.1"
	steps={[
		{ from: 'left', message: 'Request: who has 192.0.2.1?', note: '[Operation 1](#code-request), sent as a broadcast. Every device receives it, and only the owner answers.' },
		{ from: 'right', message: 'Reply: 192.0.2.1 is at 00-00-5E-00-53-01', note: '[Operation 2](#code-reply), sent only to the host. The router already saved the host’s address from the request.' },
		{ from: 'left', message: 'IPv4 packet', note: 'Now the host can fill in the destination MAC address.' }
	]}
/>

### Claiming an address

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
