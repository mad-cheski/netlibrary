As in the other programs, `getaddrinfo()` turns a name into an address. This time we ask only for IPv4, because IPv6 has [its own ICMP](/protocols/icmpv6).

```c [ping.c] src=./ping.c#L1-L30
```
