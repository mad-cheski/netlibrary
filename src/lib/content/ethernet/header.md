<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import TypeFieldDiagram from '#lib/components/TypeFieldDiagram.svelte';
</script>

### Type or length

Two frame formats share the same network, and both start with the two MAC addresses. The receiver skips those 12 bytes and reads the next two as one number. That number tells it which format the frame uses and what to do with the rest.

<TypeFieldDiagram
	caption="What the receiver does with three different values."
	cites={[{ rfc: 9542, section: '3' }, { rfc: 1122, section: '2.3.3', page: 25 }, { rfc: 1042, page: 3 }]}
	examples={[
		{
			value: 0x0800,
			then: '[0x0800](#code-ipv4) is the EtherType of IPv4, so it hands the rest of the frame to IPv4.',
			next: [{ label: 'IPv4 packet', layer: 'internet' }]
		},
		{
			value: 0x6000,
			then: 'Also an EtherType, but this receiver does not know the protocol. It cannot tell what the rest means, so it ignores the frame.',
			next: [{ label: 'Unknown protocol' }]
		},
		{
			value: 0x0054,
			then: 'It takes the next 84 bytes as data. The number did not name a protocol, so it looks for the name in the LLC header, at the start of the data.',
			next: [{ label: 'LLC header', layer: 'link' }, { label: 'Data' }]
		}
	]}
/>

The two bytes after the addresses can hold either an EtherType or a payload length. The ranges do not overlap: EtherTypes start at 0x0600 (1536) and a length is never above 1500, so a receiver can always tell which one it has. The values in between, 1501 to 1535, are not valid as either. <Cite rfc={1122} section="2.3.3" page={25} />

### Reading a frame

<Example title="Parsing a frame" beej={['byte-order', 'lowlevel']}>
{#snippet c()}

Reading byte by byte works on any CPU, needs no packed struct and makes the length check explicit.

```c [ethernet.c] src=./c/ethernet.c
```

```c [ethernet_test.c] src=./c/ethernet_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ethernet_test.c -o ethernet_test && ./ethernet_test
```

It prints:

```text src=./c/ethernet_test.out
```

The system has its own version of this structure. `<net/ethernet.h>` declares `struct ether_header`, and the 14 bytes match the frame exactly.

| Field           | Member        | Note                                                          |
| --------------- | ------------- | ------------------------------------------------------------- |
| Destination MAC | `ether_dhost` | 6 bytes, in the order they are sent                           |
| Source MAC      | `ether_shost` | 6 bytes, in the order they are sent                           |
| EtherType       | `ether_type`  | Use `ntohs()`, then compare with `ETHERTYPE_IP` or `ETHERTYPE_ARP` |

The payload has no length field in this format. A short packet arrives padded to 46 bytes, so read the real length from the protocol inside. <Cite rfc={894} page={1} />

{/snippet}
</Example>
