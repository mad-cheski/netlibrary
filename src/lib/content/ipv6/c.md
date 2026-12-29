<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

`<netinet/ip6.h>` declares `struct ip6_hdr`. The first three fields share one 32-bit number, so convert it once and then separate the bits.

| Field                 | Member               | How to read it                                      |
| --------------------- | -------------------- | --------------------------------------------------- |
| Version               | `ip6_flow`           | `ntohl(ip6_flow) >> 28`                             |
| Traffic class         | `ip6_flow`           | `ntohl(ip6_flow) >> 20 & 0xff`                      |
| Flow label            | `ip6_flow`           | `ntohl(ip6_flow) & 0xfffff`                         |
| Payload length        | `ip6_plen`           | `ntohs(ip6_plen)`. Add 40 for the whole packet      |
| Next header           | `ip6_nxt`            | Compare with `IPPROTO_ICMPV6`, `IPPROTO_FRAGMENT`   |
| Hop limit             | `ip6_hlim`           | One byte, no conversion                             |
| Addresses             | `ip6_src`, `ip6_dst` | `struct in6_addr`, 16 bytes in the order they are sent |

### Finding the payload

In IPv4 the header length says where the data starts. In IPv6 you must follow the chain of extension headers, and each length in it comes from the network. Only the first fragment of a packet contains the header of the upper protocol, and its data is incomplete. <Cite rfc={8200} section="4.5" />

Before you read a TCP or UDP header from the result, check that `length` is large enough for it.

```c [ipv6.c] src=./c/ipv6.c
```

```c [ipv6_test.c] src=./c/ipv6_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ipv6_test.c -o ipv6_test && ./ipv6_test
```

It prints:

```text src=./c/ipv6_test.out
```

### Printing and comparing addresses

Give `inet_ntop()` a buffer of `INET6_ADDRSTRLEN` bytes. To compare two addresses, compare their bytes: the same address can be written in several ways, so comparing text gives wrong answers. <Cite rfc={5952} section="3.1" />

```c [ip6_hdr.c] src=./c/ip6_hdr.c
```

```c [ip6_hdr_test.c] src=./c/ip6_hdr_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ip6_hdr_test.c -o ip6_hdr_test && ./ip6_hdr_test
```

It prints:

```text src=./c/ip6_hdr_test.out
```

A link-local address is valid on one link only, so it is not enough to open a connection. <Cite rfc={4291} section="2.5.6" /> Put the number of the interface, from `if_nametoindex()`, in `sin6_scope_id`.

### Checksum with the pseudo-header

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
