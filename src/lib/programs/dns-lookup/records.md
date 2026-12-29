The answers come after the question. Each one has a name, which is often a [pointer](/protocols/dns#names) of two bytes, then the type, the class, the time to live and the length of the data.

```c [dns_lookup.c] src=./dns_lookup.c#L93-L131
```

Every length here comes from the network. The program compares each one with what is left before it reads, because a wrong number could lead it outside the message.
