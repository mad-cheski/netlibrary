<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Reading a header

The data offset and the length of each option come from the network. An option with length zero would trap a careless loop. A window scale above 14 must be treated as 14. <Cite rfc={7323} section="2.3" />

<Example title="Parsing a header with options" beej={['byte-order']}>
{#snippet c()}

```c [tcp.c] src=./c/tcp.c
```

```c [tcp_test.c] src=./c/tcp_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tcp_test.c -o tcp_test && ./tcp_test
```

It prints:

```text src=./c/tcp_test.out
```

The system has its own version of this structure. `<netinet/tcp.h>` declares `struct tcphdr`. The BSD names below work on Linux as well, as long as `_DEFAULT_SOURCE` is defined.

| Field                   | Member                 | How to read it                                      |
| ----------------------- | ---------------------- | --------------------------------------------------- |
| Ports                   | `th_sport`, `th_dport` | `ntohs()`                                           |
| Sequence number         | `th_seq`               | `ntohl(th_seq)`                                     |
| Acknowledgment number   | `th_ack`               | `ntohl(th_ack)`, only if `TH_ACK` is set            |
| Data offset             | `th_off`               | Header size in bytes is `th_off * 4`                |
| Flags                   | `th_flags`             | One byte: `th_flags & TH_SYN`                       |
| Window                  | `th_win`               | `ntohs(th_win)`, then apply the window scale, except in a SYN |
| Checksum                | `th_sum`               | Covers the pseudo-header, header and data           |

{/snippet}
</Example>
