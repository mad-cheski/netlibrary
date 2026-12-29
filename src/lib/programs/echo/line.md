Here is the classic mistake with TCP: to send a line and expect one `recv()` to return the same line. It can bring only a part. The client knows how many bytes it sent, so it reads until it has as many.

```c [echo_client.c] src=./echo_client.c#L29-L52
```

This works on your computer without the loop, almost always. On a real network it would fail sometimes, which is worse than failing every time.
