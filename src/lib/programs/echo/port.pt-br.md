<!-- source: 3c2301552010 -->

O servidor escolhe a sua porta, porque os clientes precisam saber onde encontrá-lo. `bind()` a reserva, e `listen()` diz ao sistema para aceitar conexões. Dali em diante, o sistema faz o [handshake](/pt-br/protocols/tcp#opening) sozinho, mesmo enquanto o programa está ocupado.

```c [echo_server.c] src=./echo_server.c#L1-L32
```

- **`INADDR_LOOPBACK`** é 127.0.0.1, então só programas deste computador conseguem se conectar. Com `INADDR_ANY`, a rede inteira conseguiria.
- **`htons()` e `htonl()`** põem os bytes na ordem usada na rede, com o mais significativo primeiro.
- **`SO_REUSEADDR`** está ali por causa do [TIME-WAIT](/pt-br/protocols/tcp#closing). O sistema se lembra de conexões antigas por um tempo, e recusaria a porta.
