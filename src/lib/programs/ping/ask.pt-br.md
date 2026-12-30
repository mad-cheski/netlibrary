<!-- source: ecb68d1069aa -->

O pedido inteiro é um cabeçalho de 8 bytes: [tipo 8](/pt-br/protocols/icmp#code-echo-request), código 0 e um número de sequência. `sendto()` recebe o endereço a cada mensagem, então o socket não precisa de `connect()`.

```c [ping.c] src=./ping.c#L54-L67
```

O número de sequência importa. Uma resposta que demorou mais de um segundo chega durante o próximo pedido. Sem a comparação, ela contaria como uma resposta extremamente rápida.
