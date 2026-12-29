<script>
	import Example from '#lib/components/Example.svelte';
</script>

### Reading the fields

Three fields share the first 32 bits: version, traffic class and flow label.

<Example title="The names in the system headers" beej={['byte-order', 'structs']}>
{#snippet c()}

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

{/snippet}
</Example>
