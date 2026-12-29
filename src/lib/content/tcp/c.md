<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

`<netinet/tcp.h>` declares `struct tcphdr`. The BSD names below work on Linux as well, as long as `_DEFAULT_SOURCE` is defined.

| Field                   | Member                 | How to read it                                      |
| ----------------------- | ---------------------- | --------------------------------------------------- |
| Ports                   | `th_sport`, `th_dport` | `ntohs()`                                           |
| Sequence number         | `th_seq`               | `ntohl(th_seq)`                                     |
| Acknowledgment number   | `th_ack`               | `ntohl(th_ack)`, only if `TH_ACK` is set            |
| Data offset             | `th_off`               | Header size in bytes is `th_off * 4`                |
| Flags                   | `th_flags`             | One byte: `th_flags & TH_SYN`                       |
| Window                  | `th_win`               | `ntohs(th_win)`, then apply the window scale, except in a SYN |
| Checksum                | `th_sum`               | Covers the pseudo-header, header and data           |

### Reading from a stream

This is the mistake almost everyone makes once: `recv()` returns the bytes that happen to be there, not a whole message. Call it again until you have what you need. <Cite rfc={9293} section="3.7" /> `send()` can also accept only part of the data.

```c [tcp_socket.c] src=./c/tcp_socket.c
```

```c [tcp_socket_test.c] src=./c/tcp_socket_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tcp_socket_test.c -o tcp_socket_test && ./tcp_socket_test
```

It prints:

```text src=./c/tcp_socket_test.out
```

`MSG_NOSIGNAL` does not exist on every system. Where it is missing, look for the socket option `SO_NOSIGPIPE`, or ignore the signal `SIGPIPE`.

In a real protocol, send the length of each message first, or end it with a character that cannot appear inside.

### Comparing sequence numbers

`a < b` is wrong when the numbers wrap around. Subtract them instead. <Cite rfc={9293} section="3.4" />

```c [tcp_sequence.c] src=./c/tcp_sequence.c
```

```c [tcp_sequence_test.c] src=./c/tcp_sequence_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tcp_sequence_test.c -o tcp_sequence_test && ./tcp_sequence_test
```

It prints:

```text src=./c/tcp_sequence_test.out
```

### Parsing a header with options

The data offset and the length of each option come from the network. An option with length zero would trap a careless loop. <Cite rfc={9293} section="3.1" /> A window scale above 14 must be treated as 14. <Cite rfc={7323} section="2.3" />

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
