Ping used to need a raw socket, and with it administrator rights, because a raw socket can send any packet. Linux has a simpler way: `SOCK_DGRAM` with `IPPROTO_ICMP`. The program can send only echo requests, and the system does the rest.

```c [ping.c] src=./ping.c#L32-L43
```

With this socket, the system fills in the [identifier](/protocols/icmp#field-identifier) and the [checksum](/protocols/icmp#field-checksum), and gives the program only the replies to its own requests.
