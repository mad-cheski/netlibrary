The client needs no `bind()`. It says where it wants to go, and the system chooses the rest.

```c [echo_client.c] src=./echo_client.c#L1-L27
```

If nobody is listening on that port, the other side answers with [RST](/protocols/tcp#codes), and `connect()` fails at once with “Connection refused”.
