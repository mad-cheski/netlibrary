<!-- source: d842c43225f1 -->

Como nos outros programas, `getaddrinfo()` transforma um nome em um endereço. Desta vez pedimos só IPv4, porque o IPv6 tem [o seu próprio ICMP](/pt-br/protocols/icmpv6).

```c [ping.c] src=./ping.c#L1-L30
```
