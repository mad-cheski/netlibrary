<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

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

### What a receiver does

1. Check that it supports the hardware type and the protocol type.
2. If the sender’s IPv4 address is already in the table, update its MAC address.
3. Check whether the target address is its own. If it is not, stop.
4. Add the sender to the table, if step 2 did not find it there.
5. If the operation is a request, swap the sender and target fields, fill in its own MAC address and send the reply.

This is the procedure from <Cite rfc={826} />. Nothing in it verifies that the sender is telling the truth. Any device on the network can claim any address, which is the basis of the attack known as ARP spoofing. <Cite rfc={5227} section="5" />

<Example title="Building a request and a reply" beej={['byte-order']}>
{#snippet c()}

Before answering, check that the packet is a request and that it asks about your own address. The reply reuses the same buffer: swap the two sides, add your MAC address and change the operation.

```c [arp.c] src=./c/arp.c
```

```c [arp_test.c] src=./c/arp_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra arp_test.c -o arp_test && ./arp_test
```

It prints:

```text src=./c/arp_test.out
```

The system also has a struct for this packet. `<netinet/if_ether.h>` declares `struct ether_arp`, which covers all 28 bytes for IPv4 over Ethernet.

| Field               | Member                   | Note                                       |
| ------------------- | ------------------------ | ------------------------------------------ |
| Hardware type       | `ea_hdr.ar_hrd`          | `htons(ARPHRD_ETHER)`                      |
| Protocol type       | `ea_hdr.ar_pro`          | `htons(ETHERTYPE_IP)`                      |
| Address lengths     | `ea_hdr.ar_hln`, `ar_pln` | 6 and 4                                   |
| Operation           | `ea_hdr.ar_op`           | `htons(ARPOP_REQUEST)` or `htons(ARPOP_REPLY)` |
| Sender MAC and IPv4 | `arp_sha`, `arp_spa`     | Byte arrays, so no conversion              |
| Target MAC and IPv4 | `arp_tha`, `arp_tpa`     | Byte arrays, so no conversion              |

The three 16-bit fields are sent with the most significant byte first, and there is no padding between addresses.

{/snippet}
</Example>
