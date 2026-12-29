This is the whole file, for Linux:

```c [ping.c] src=./ping.c
```

Compile it and try your own computer first:

```bash
cc -std=c17 -Wall -Wextra ping.c -o ping && ./ping 127.0.0.1
```

It prints something like:

```text src=./session.txt
```

If the socket fails with “Permission denied”, your group is outside the range in `/proc/sys/net/ipv4/ping_group_range`.

Some things to try:

- **Compare distances.** Try your router, a site in your country and one on another continent.
- **Try an address that nobody uses,** such as 192.0.2.1, and see what happens without an answer.
- **Compare it with the `ping` of your system.** The times should be close.
