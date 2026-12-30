<!-- source: 91be678e968e -->

O cliente não precisa de `bind()`. Ele diz para onde quer ir, e o sistema escolhe o resto.

```c [echo_client.c] src=./echo_client.c#L1-L27
```

Se ninguém está ouvindo naquela porta, o outro lado responde com [RST](/pt-br/protocols/tcp#codes), e `connect()` falha na hora com “Connection refused” (conexão recusada).
