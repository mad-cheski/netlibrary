The ID comes from `getrandom()`, because it has to be impossible to guess. The last four bits of the flags hold the [result](/protocols/dns#codes): zero is good, and three means that the name does not exist.

```c [dns_lookup.c] src=./dns_lookup.c#L133-L184
```
