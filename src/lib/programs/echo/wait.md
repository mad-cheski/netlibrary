`accept()` waits until a client arrives and returns a **new socket** for it. The first socket continues to wait for others. That is how one port can serve many clients: each connection has a socket of its own.

```c [echo_server.c] src=./echo_server.c#L58-L86
```

It also says who arrived. The client did not choose a port, so the system gave it a free one.
