A **socket** is a number that stands for one end of the conversation. `socket()` creates it, and nothing goes out yet. `connect()` is what sends the first packet and waits for the answer.

```c [http_get.c] src=./http_get.c#L26-L39
```

The loop matters. If the first address does not answer, the next one may. A failed socket cannot be used again, so each try gets a new one.
