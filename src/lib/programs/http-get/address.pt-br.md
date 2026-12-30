<!-- source: 52113ac9dc97 -->

As pessoas usam nomes, e `connect()` precisa de um endereço. `getaddrinfo()` faz a busca toda: lê os arquivos locais, pergunta ao DNS e devolve uma lista, porque um nome pode ter vários endereços.

```c [http_get.c] src=./http_get.c#L1-L24
```

`AF_UNSPEC` aceita as duas versões do IP, então o mesmo programa funciona com IPv4 e IPv6. `SOCK_STREAM` diz que queremos uma conexão, o que significa TCP.
