<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

An ICMPv6 message is the payload of an IPv6 packet, in the place where TCP or UDP would be. Each row opens the payload of the row above.

<NestingDiagram
	caption="A neighbor solicitation with the MAC address of the sender as an option."
	cites={[{ rfc: 4443, section: '2.1' }, { rfc: 4861, section: '4.3' }, { rfc: 2464, section: '3' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x86DD](/protocols/ethernet#code-ipv6) says: the payload is an IPv6 packet.' },
		{ name: 'IPv6 header', layer: 'internet', header: 40, next: '[Next header](/protocols/ipv6#field-next-header) [58](/protocols/ipv6#code-icmpv6) says: the payload is an ICMPv6 message.' },
		{ name: 'ICMPv6 message', layer: 'internet', header: 24, next: '[Type 135](#code-neighbor-solicitation) says: this is a neighbor solicitation. The option is of type [1](#code-source-link-layer-address).' }
	]}
	data={{ label: 'Option', size: 8 }}
/>

### Where a question goes

A device looks for 2001:db8:0:1::1. The end of that address, 00:0001, reappears in the group and in the Ethernet destination.

<EncapsulationDiagram
	caption="[Type 135](#code-neighbor-solicitation) is a neighbor solicitation. It names three destinations: a MAC address, a group and the address being looked up."
	cites={[{ rfc: 4861, section: '4.3' }, { rfc: 4291, section: '2.7.1' }, { rfc: 2464, section: '7' }]}
	parts={[
		{ label: 'Ethernet header', size: 'to 33-33-FF-00-00-01', layer: 'link', grow: 1 },
		{ label: 'IPv6 header', size: 'to ff02::1:ff00:1', layer: 'internet', grow: 1 },
		{ label: 'ICMPv6, type 135', size: 'target 2001:db8:0:1::1', layer: 'internet', grow: 1.1 }
	]}
/>

The [IPv6 page](/protocols/ipv6#diagrams) shows how a device gets an address, finds a MAC address and learns the path MTU. All three use ICMPv6. The next diagrams show what it does not cover.

### An address that is already taken

Before a device uses an address, it asks whether anyone else has it. This time, someone does.

<SequenceDiagram
	caption="Duplicate address detection. The question came from ::, so the answer cannot be sent back and goes to everyone."
	cites={[{ rfc: 4862, section: '5.4' }, { rfc: 4861, section: '7.2.4' }]}
	left="New device"
	right="Current owner"
	steps={[
		{ from: 'left', message: 'Is anyone using 2001:db8:0:1::10?', note: 'A [neighbor solicitation](#code-neighbor-solicitation), sent from :: because the address is not confirmed.' },
		{ from: 'right', message: 'Yes, I am', note: 'A [neighbor advertisement](#code-neighbor-advertisement) to ff02::1, the group of all devices. The new device must not use the address.' }
	]}
/>

### Is my neighbor still there?

Unlike an ARP entry, a neighbor entry goes through [states](#technical), and the device checks an old one only when it needs it.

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

### A better router

<SequenceDiagram
	caption="A redirect. The first packet is still delivered."
	cites={[{ rfc: 4861, section: '8' }, { rfc: 4861, section: '4.5' }]}
	left="Host"
	right="Router 1"
	steps={[
		{ from: 'left', message: 'Packet for 2001:db8:0:2::7', note: 'Router 1 forwards it through router 2, on the same link as the host.' },
		{ from: 'right', message: '[Redirect](#code-redirect): use router 2', note: 'The host sends its next packets for this destination straight to router 2.' }
	]}
/>
