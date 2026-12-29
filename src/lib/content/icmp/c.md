<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

On Linux, `<netinet/ip_icmp.h>` declares `struct icmphdr`. The second half is a union, because its meaning depends on the type.

| Field                  | Member                          | Note                                       |
| ---------------------- | ------------------------------- | ------------------------------------------ |
| Type                   | `type`                          | `ICMP_ECHO`, `ICMP_ECHOREPLY`, `ICMP_TIME_EXCEEDED` |
| Code                   | `code`                          | For type 3: `ICMP_PORT_UNREACH`, `ICMP_FRAG_NEEDED` |
| Checksum               | `checksum`                      | Covers header and data                     |
| Identifier, sequence   | `un.echo.id`, `un.echo.sequence` | Use `htons()` and `ntohs()`               |
| Next-hop MTU           | `un.frag.mtu`                   | Only for type 3, code 4. Use `ntohs()`                  |

### Building an echo request

Set the checksum field to zero, calculate over the whole message and then store the result. <Cite rfc={792} page={14} />

```c [icmp.c] src=./c/icmp.c
```

```c [icmp_test.c] src=./c/icmp_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra icmp_test.c -o icmp_test && ./icmp_test
```

It prints:

```text src=./c/icmp_test.out
```

### Sending a real ping on Linux

This program sends one echo request and measures the time until the reply.

```c [ping.c] src=./c/ping.c
```

```bash
cc -std=c17 -Wall -Wextra ping.c -o ping && ./ping 127.0.0.1
```

If `socket` fails with “Permission denied”, your group is outside the range in `/proc/sys/net/ipv4/ping_group_range`.
