<!-- source: 3a3918da2872 -->

`SOCK_DGRAM` dá um socket [UDP](/pt-br/protocols/udp). Aqui não há handshake: `connect()` não envia nada. Ele só anota o endereço do servidor, para que `send()` saiba para onde ir e `recv()` ignore datagramas de qualquer outro.

```c [dns_lookup.c] src=./dns_lookup.c#L54-L68
```

O limite de tempo é essencial. O UDP não avisa sobre um datagrama perdido, e sem um limite `recv()` poderia esperar para sempre.
