<!-- source: 72f1bd72c1f6 -->

O servidor lê o que há e envia de volta, até `recv()` devolver zero. Ele não procura linhas, e nem precisa: os bytes voltam na ordem em que vieram.

```c [echo_server.c] src=./echo_server.c#L34-L56
```
