<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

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

<Example title="Building a DISCOVER message" beej={['broadcast-packetshello-world']}>
{#snippet c()}

BOOTP messages have at least 300 bytes. Some servers and relay agents ignore anything shorter, so the rest is filled with zeros. <Cite rfc={1542} section="2.1" />

```c [dhcp_discover.c] src=./c/dhcp_discover.c
```

```c [dhcp_discover_test.c] src=./c/dhcp_discover_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dhcp_discover_test.c -o dhcp_discover_test && ./dhcp_discover_test
```

It prints:

```text src=./c/dhcp_discover_test.out
```

Take the transaction ID from `getrandom()` or `arc4random()`. Sending the message takes some preparation: the socket needs `SO_BROADCAST`, port 68 normally requires administrator rights, and an interface without an address may need `SO_BINDTODEVICE` on Linux or a raw socket. Try it only on a network that you manage.

{/snippet}
</Example>

### When nobody answers

UDP does not repeat lost messages, so the client does. It waits about 4 seconds, then about 8, and doubles the time up to 64 seconds. A random part of up to one second keeps the devices from all asking at the same moment, for example after a power cut. <Cite rfc={2131} section="4.1" />

That is for getting an address. To renew one, there is no hurry: the device waits for half of the time left until the next step, but at least 60 seconds. <Cite rfc={2131} section="4.4.5" />

If no server ever answers, many systems choose an address that starts with **169.254** by themselves. It works only between devices on the same link. Seeing one of these is a sign that DHCP failed. <Cite rfc={3927} section="2.1" />

### Two devices, one address

Both sides check that an address is free. The server can try to ping it before the offer, and the device asks with ARP before it starts using it. If someone answers, the device sends a DECLINE and starts again.
