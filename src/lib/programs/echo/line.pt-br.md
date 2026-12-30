<!-- source: e6afbfa81b03 -->

Aqui está o erro clássico com o TCP: enviar uma linha e esperar que um `recv()` devolva a mesma linha. Ele pode trazer só uma parte. O cliente sabe quantos bytes enviou, então lê até ter a mesma quantidade.

```c [echo_client.c] src=./echo_client.c#L29-L52
```

No seu computador isto funciona sem o laço, quase sempre. Em uma rede de verdade falharia às vezes, o que é pior do que falhar sempre.
