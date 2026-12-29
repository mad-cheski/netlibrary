This is the whole file, for Linux:

```c [dns_lookup.c] src=./dns_lookup.c
```

Compile it and ask a public server, such as 1.1.1.1 or 8.8.8.8:

```bash
cc -std=c17 -Wall -Wextra dns_lookup.c -o dns_lookup && ./dns_lookup 1.1.1.1 example.com
```

With a test server on the same computer, it prints:

```text src=./session.txt
```

Some things to try:

- **Run it a few times,** some seconds apart. With a public server, the number of seconds usually goes down, because the answer comes from its memory.
- **Ask an address that nobody uses:** `./dns_lookup 192.0.2.1 example.com`. After three questions and six seconds, it gives up.
- **Ask a closed port:** `./dns_lookup 127.0.0.1 example.com 5999`. This time it fails at once, because [ICMP reports it](/protocols/udp#closed).
- **Ask for `www.github.com`.** It is an [alias](/protocols/dns#resolver), and the program skips that record to find the address.
