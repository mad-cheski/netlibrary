<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

The IPv6 header has no checksum, so the protocols above must protect the addresses. [TCP](/protocols/tcp), [UDP](/protocols/udp) and [ICMPv6](/protocols/icmpv6) include a **pseudo-header** in their own checksum: both addresses, the length and the next header value. It is never sent. This is also why UDP may not leave its checksum at zero, except in some tunnels. <Cite rfc={8200} section="8.1" />

<Example title="Checksum with the pseudo-header">
{#snippet c()}

TCP, UDP and ICMPv6 all use this calculation. If the packet has a routing header, use the final destination address.

UDP has two extra rules. When sending, replace a result of zero with 0xffff. When receiving, discard a datagram whose checksum field is zero before you calculate anything. <Cite rfc={8200} section="8.1" />

```c [checksum.c] src=./c/checksum.c
```

```c [checksum_test.c] src=./c/checksum_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra checksum_test.c -o checksum_test && ./checksum_test
```

It prints:

```text src=./c/checksum_test.out
```

{/snippet}
</Example>
