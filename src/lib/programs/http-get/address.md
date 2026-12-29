People use names, and `connect()` needs an address. `getaddrinfo()` does the whole search: it reads the local files, asks DNS and returns a list, because one name can have several addresses.

```c [http_get.c] src=./http_get.c#L1-L24
```

`AF_UNSPEC` accepts both versions of IP, so the same program works over IPv4 and IPv6. `SOCK_STREAM` says that we want a connection, which means TCP.
