<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

On Linux, `<netinet/ip.h>` declares `struct iphdr`. Fields longer than one byte arrive in network byte order, so convert them before use.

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

### Parsing a header

The lengths come from the network, so check them before using them. A host must also verify the checksum and discard the packet if it is wrong. <Cite rfc={1122} section="3.2.1.2" page={29} />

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

### Reading the flags with `struct iphdr`

The flags and the offset share 16 bits. Two mistakes are common: testing `IP_DF` before calling `ntohs()`, and forgetting that the offset counts units of 8 bytes. <Cite rfc={791} section="3.1" />

```c [iphdr.c] src=./c/iphdr.c
```

```c [iphdr_test.c] src=./c/iphdr_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra iphdr_test.c -o iphdr_test && ./iphdr_test
```

It prints:

```text src=./c/iphdr_test.out
```
