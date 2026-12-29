`SOCK_DGRAM` gives a [UDP](/protocols/udp) socket. There is no handshake here: `connect()` sends nothing. It only notes the address of the server, so that `send()` knows where to go and `recv()` ignores datagrams from anybody else.

```c [dns_lookup.c] src=./dns_lookup.c#L54-L68
```

The time limit is essential. UDP does not report a lost datagram, and without a limit `recv()` could wait forever.
