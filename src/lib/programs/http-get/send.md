`send()` copies data to the system, and the system sends it when it can. If its buffer is almost full, it takes only a part and returns how much. The program has to come back with the rest.

```c [http_get.c] src=./http_get.c#L57-L68
```

`MSG_NOSIGNAL` is for the case where the other side has already closed. Without it, the system would end the whole program instead of returning an error.
