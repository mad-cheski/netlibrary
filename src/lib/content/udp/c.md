<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

`<netinet/udp.h>` declares `struct udphdr`. The BSD names below work on Linux as well.

| Field            | Member     | How to read it                                       |
| ---------------- | ---------- | ---------------------------------------------------- |
| Source port      | `uh_sport` | `ntohs(uh_sport)`                                    |
| Destination port | `uh_dport` | `ntohs(uh_dport)`                                    |
| Length           | `uh_ulen`  | `ntohs(uh_ulen)`, header included                    |
| Checksum         | `uh_sum`   | Compare with zero before you verify it               |

You need this struct only to read raw packets. A normal program uses a socket, and the kernel handles the header.

### One send, one receive

Each `sendto()` creates one datagram, and each `recvfrom()` returns one. The boundaries between messages are kept, unlike in [TCP](/protocols/tcp#c). If your buffer is too small, the rest of the datagram is lost. On Linux, `MSG_TRUNC` makes the call return the real size, so you can notice. The test relies on it, so it is meant for Linux.

```c [udp_socket.c] src=./c/udp_socket.c
```

```c [udp_socket_test.c] src=./c/udp_socket_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra udp_socket_test.c -o udp_socket_test && ./udp_socket_test
```

It prints:

```text src=./c/udp_socket_test.out
```

Receiving zero bytes is not an error: it is a datagram without data. <Cite rfc={768} page={2} />

### Parsing and verifying a datagram

The length field comes from the network, and it can disagree with the size of the packet. The checksum needs the addresses from the IPv4 header. <Cite rfc={768} page={2} />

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

For IPv6, use the [function from the IPv6 page](/protocols/ipv6#c) and reject a checksum field of zero. <Cite rfc={8200} section="8.1" />
