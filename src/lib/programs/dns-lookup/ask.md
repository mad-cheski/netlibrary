This loop is what TCP would do for us. The program sends the question and waits. After two seconds with no datagram, or after an error, it tries again, three times in all. A datagram that does not match is ignored, and the wait starts again.

```c [dns_lookup.c] src=./dns_lookup.c#L79-L91
```

One `recv()` returns one whole message. The loops that TCP needs to join the pieces do not exist here.
