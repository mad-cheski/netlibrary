<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

The checksum covers the header, the data and a **pseudo-header** taken from IP: both addresses, the protocol number and the length. A datagram delivered to the wrong host therefore fails the test. <Cite rfc={768} page={2} />

The value zero is special:

- **Over IPv4,** it means “no checksum”. A sender whose calculation gives zero sends 0xFFFF instead, which is equivalent. <Cite rfc={768} page={2} />
- **Over IPv6,** it is not allowed, except in some tunnels, and the receiver discards the datagram. <Cite rfc={8200} section="8.1" />

A host discards a datagram with a wrong checksum without telling anyone.

<Example title="Parsing and verifying a datagram" beej={['byte-order']}>
{#snippet c()}

The length field comes from the network, and it can disagree with the size of the packet. The checksum needs the addresses from the IPv4 header.

```c [udp.c] src=./c/udp.c
```

```c [udp_test.c] src=./c/udp_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra udp_test.c -o udp_test && ./udp_test
```

It prints:

```text src=./c/udp_test.out
```

For IPv6, use the [function from the IPv6 page](/protocols/ipv6#checksum) and reject a checksum field of zero.

`<netinet/udp.h>` declares `struct udphdr`. The BSD names below work on Linux as well.

| Field            | Member     | How to read it                                       |
| ---------------- | ---------- | ---------------------------------------------------- |
| Source port      | `uh_sport` | `ntohs(uh_sport)`                                    |
| Destination port | `uh_dport` | `ntohs(uh_dport)`                                    |
| Length           | `uh_ulen`  | `ntohs(uh_ulen)`, header included                    |
| Checksum         | `uh_sum`   | Compare with zero before you verify it               |

You need this struct only to read raw packets. A normal program uses a socket, and the kernel handles the header.

{/snippet}
</Example>
