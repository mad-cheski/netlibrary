<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

### Inside the packet

A DHCP message is the payload of a UDP datagram, even when the device has no address yet: the IPv4 header is there, with 0.0.0.0 as the source. Each row opens the payload of the row above.

<NestingDiagram
	caption="The first message of a new device. A message has at least 300 bytes, so the options are filled up with zeros."
	cites={[{ rfc: 2131, section: '2' }, { rfc: 2131, section: '4.1' }, { rfc: 1542, section: '2.1' }]}
	rows={[
		{ name: 'Ethernet header', layer: 'link', header: 14, trailer: 4, next: 'EtherType [0x0800](/protocols/ethernet#code-ipv4) says: the payload is an IPv4 packet.' },
		{ name: 'IPv4 header', layer: 'internet', header: 20, next: '[Protocol](/protocols/ipv4#field-protocol) 17 says: the payload is a UDP datagram.' },
		{ name: 'UDP header', layer: 'transport', header: 8, next: 'Destination port [67](/protocols/udp#code-dhcp) says: the data is for a DHCP server.' },
		{ name: 'DHCP fixed part', layer: 'application', header: 240, next: 'The [magic cookie](#field-cookie) says: options follow. [Option 53](#code-message-type) gives the type of the message.' }
	]}
	data={{ label: 'Options', size: 60 }}
/>

### Getting an address

Four messages: discover, offer, request and acknowledgment. The label shows the [state](#table-client-states) of the device after each one.

<SequenceDiagram
	caption="A device joins the network. The request is a broadcast too, so that other servers learn that their offers were not chosen."
	cites={[{ rfc: 2131, section: '3.1' }, { rfc: 2131, section: '4.4' }]}
	left="New device"
	right="DHCP server"
	steps={[
		{ from: 'left', message: '[DISCOVER](#code-discover): is there a server?', note: 'A broadcast from 0.0.0.0, with the MAC address of the device inside.', states: ['[SELECTING](#code-selecting)'] },
		{ from: 'right', message: '[OFFER](#code-offer): you can have 192.0.2.10', note: 'With the lease time and other settings. Several servers may answer.', states: ['[SELECTING](#code-selecting)'] },
		{ from: 'left', message: '[REQUEST](#code-request): I want 192.0.2.10', note: 'The device chose this offer. It names the server with [option 54](#code-server-identifier).', states: ['[REQUESTING](#code-requesting)'] },
		{ from: 'right', message: '[ACK](#code-ack): it is yours for 24 hours', note: 'The device checks with ARP that nobody else has the address, and then uses it.', states: ['[BOUND](#code-bound)'] }
	]}
/>

### Keeping the address

A lease of 24 hours, if nobody answers the renewals. Normally the server answers the first one, and the count starts again.

<EncapsulationDiagram
	caption="The life of a lease, not to scale. The device asks for more time at half of it, long before it runs out."
	cites={[{ rfc: 2131, section: '4.4.5' }]}
	parts={[
		{ label: 'BOUND', size: '0 to 12 hours', layer: 'application', grow: 2.4 },
		{ label: 'RENEWING', size: '12 to 21 hours', layer: 'application', grow: 1.8 },
		{ label: 'REBINDING', size: '21 to 24 hours', layer: 'application', grow: 1.3 },
		{ label: 'No address', size: 'after 24 hours', grow: 1.2 }
	]}
/>

- **[BOUND](#code-bound):** the device uses the address and stays quiet.
- **[RENEWING](#code-renewing):** it asks the server that gave it the address, directly and not by broadcast.
- **[REBINDING](#code-rebinding):** that server did not answer, so it asks any server by broadcast.
- **No address:** the lease is over. The device must stop using the address at once and start from the beginning.

<SequenceDiagram
	caption="A normal renewal takes two messages."
	cites={[{ rfc: 2131, section: '4.4.5' }]}
	left="Device"
	right="DHCP server"
	steps={[
		{ from: 'left', message: '[REQUEST](#code-request): may I keep 192.0.2.10?', note: 'Half of the lease has passed.', states: ['[RENEWING](#code-renewing)'] },
		{ from: 'right', message: '[ACK](#code-ack): yes, for another 24 hours', note: 'The device can use the address without interruption.', states: ['[BOUND](#code-bound)'] }
	]}
/>

### Coming back to another network

A laptop remembers the address it had at home and asks for it at the office.

<SequenceDiagram
	caption="The address does not belong to this network, so the server refuses it."
	cites={[{ rfc: 2131, section: '3.2' }, { rfc: 2131, section: '4.3.2' }]}
	left="Laptop"
	right="Office server"
	steps={[
		{ from: 'left', message: '[REQUEST](#code-request): may I use 192.0.2.10 again?', note: 'It skips the first two messages, because it remembers an address.', states: ['[REBOOTING](#code-rebooting)'] },
		{ from: 'right', message: '[NAK](#code-nak): no', note: 'The address is wrong for this network. The laptop starts again with DISCOVER.', states: ['[INIT](#code-init)'] }
	]}
/>

### When the server is on another network

Routers do not forward broadcasts. A **relay agent**, normally part of the router, passes the messages on.

<SequenceDiagram
	caption="The relay agent writes its own address in the message, and the server answers to it."
	cites={[{ rfc: 1542, section: '4' }, { rfc: 1542, section: '4.1.1' }, { rfc: 2131, section: '4.1' }]}
	left="Relay agent"
	right="Distant DHCP server"
	steps={[
		{ from: 'left', message: '[DISCOVER](#code-discover), relay agent 198.51.100.1', note: 'It received the broadcast of a device and put its own address in [giaddr](#field-giaddr).' },
		{ from: 'right', message: '[OFFER](#code-offer): 198.51.100.20', note: 'giaddr told the server which network the device is on. The relay agent delivers the offer.' }
	]}
/>
