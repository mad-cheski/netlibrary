The whole request is a header of 8 bytes: [type 8](/protocols/icmp#code-echo-request), code 0 and a sequence number. `sendto()` takes the address with each message, so the socket needs no `connect()`.

```c [ping.c] src=./ping.c#L54-L67
```

The sequence number matters. A reply that took longer than a second arrives during the next request. Without the comparison, it would count as an extremely fast answer.
