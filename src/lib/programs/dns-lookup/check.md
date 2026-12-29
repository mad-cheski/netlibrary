Anybody can send a datagram and pretend to be the server. The reply must therefore have the random ID of the question and repeat the question itself. An attacker who cannot see the question has to guess.

```c [dns_lookup.c] src=./dns_lookup.c#L70-L77
```
