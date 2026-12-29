<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Fields that depend on the type

The first 4 bytes are always type, code and checksum. The next 4 change with the message.

| Message                            | Bytes 5 to 8                         | Source                           |
| ---------------------------------- | ------------------------------------ | -------------------------------- |
| Echo request and reply             | Identifier and sequence number       | <Cite rfc={792} page={14} />     |
| Destination unreachable, code 4    | 2 bytes unused, then the next-hop MTU | <Cite rfc={1191} section="4" /> |
| Redirect                           | IPv4 address of the better router    | <Cite rfc={792} page={12} />     |
| Parameter problem                  | Pointer to the invalid byte, then 3 bytes unused | <Cite rfc={792} page={8} /> |
| Time exceeded                      | Unused                               | <Cite rfc={792} page={6} />      |

<Example title="The names in the system headers" beej={['byte-order']}>
{#snippet c()}

On Linux, `<netinet/ip_icmp.h>` declares `struct icmphdr`. The second half is a union, because its meaning depends on the type.

| Field                  | Member                          | Note                                       |
| ---------------------- | ------------------------------- | ------------------------------------------ |
| Type                   | `type`                          | `ICMP_ECHO`, `ICMP_ECHOREPLY`, `ICMP_TIME_EXCEEDED` |
| Code                   | `code`                          | For type 3: `ICMP_PORT_UNREACH`, `ICMP_FRAG_NEEDED` |
| Checksum               | `checksum`                      | Covers header and data                     |
| Identifier, sequence   | `un.echo.id`, `un.echo.sequence` | Use `htons()` and `ntohs()`               |
| Next-hop MTU           | `un.frag.mtu`                   | Only for type 3, code 4. Use `ntohs()`                  |

{/snippet}
</Example>
