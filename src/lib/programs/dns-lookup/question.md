A DNS message starts with a [header](/protocols/dns#header) of 12 bytes. The question comes next: the name, its type and its class. In the name, each part has [its length in front](/protocols/dns#names) instead of a dot after it.

```c [dns_lookup.c] src=./dns_lookup.c#L1-L52
```

For `www.example.com`, the name becomes `3 www 7 example 3 com 0`. The numbers are written byte by byte, with the most significant first, so the program works on any processor.
