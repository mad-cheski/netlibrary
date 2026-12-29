The server chooses its port, because clients must know where to find it. `bind()` reserves it, and `listen()` tells the system to accept connections. From then on, the system does the [handshake](/protocols/tcp#opening) alone, even while the program is busy.

```c [echo_server.c] src=./echo_server.c#L1-L32
```

- **`INADDR_LOOPBACK`** is 127.0.0.1, so only programs on this computer can connect. With `INADDR_ANY`, the whole network could.
- **`htons()` and `htonl()`** put the bytes in the order used on the network, with the most significant first.
- **`SO_REUSEADDR`** is there because of [TIME-WAIT](/protocols/tcp#closing). The system remembers old connections for a while, and would refuse the port.
