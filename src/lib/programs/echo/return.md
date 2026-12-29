The server reads what is there and sends it back, until `recv()` returns zero. It does not look for lines, and it does not need to: the bytes go back in the order in which they came.

```c [echo_server.c] src=./echo_server.c#L34-L56
```
