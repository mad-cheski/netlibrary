<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Checking the header

Set the checksum field to zero, add the header as 16-bit numbers in one’s complement arithmetic, then invert every bit of the result. To verify, a receiver adds everything including the checksum and expects all bits to be 1.

The lengths come from the network, so check them before using them. A host must also verify the checksum and discard the packet if it is wrong. <Cite rfc={1122} section="3.2.1.2" page={29} />

<Example title="Parsing a header" beej={['byte-order']}>
{#snippet c()}

```c [ipv4.c] src=./c/ipv4.c
```

```c [ipv4_test.c] src=./c/ipv4_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ipv4_test.c -o ipv4_test && ./ipv4_test
```

It prints:

```text src=./c/ipv4_test.out
```

The system has its own version of this structure. On Linux, `<netinet/ip.h>` declares `struct iphdr`. Fields longer than one byte arrive in network byte order, so convert them before use.

| Field                     | Member            | How to read it                                   |
| ------------------------- | ----------------- | ------------------------------------------------ |
| Version, header length    | `version`, `ihl`  | Header size in bytes is `ihl * 4`                |
| DSCP and ECN              | `tos`             | DSCP is `tos >> 2`, ECN is `tos & 3`             |
| Total length              | `tot_len`         | `ntohs(tot_len)`                                 |
| Flags and fragment offset | `frag_off`        | `ntohs()` first, then `IP_DF`, `IP_MF`, `IP_OFFMASK` |
| Time to live              | `ttl`             | One byte, no conversion                          |
| Protocol                  | `protocol`        | Compare with `IPPROTO_ICMP`, `IPPROTO_TCP`       |
| Header checksum           | `check`           | Sum the raw header; do not convert               |
| Addresses                 | `saddr`, `daddr`  | Pass to `inet_ntop()` without converting         |

{/snippet}
</Example>
