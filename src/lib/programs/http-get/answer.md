TCP delivers a [stream of bytes](/protocols/tcp#stream), not messages. One `recv()` can return half a line or the whole page. This program does not care, because it prints each piece as it comes.

```c [http_get.c] src=./http_get.c#L70-L79
```

There are three possible results: more than zero is data, zero means that the server [closed its side](/protocols/tcp#closing), and less than zero is an error.
