<!-- source: ff07549a17c6 -->

O ping costumava precisar de um raw socket, e com ele de direitos de administrador, porque um raw socket consegue enviar qualquer pacote. O Linux tem um jeito mais simples: `SOCK_DGRAM` com `IPPROTO_ICMP`. O programa só consegue enviar echo requests, e o sistema faz o resto.

```c [ping.c] src=./ping.c#L32-L43
```

Com este socket, o sistema preenche o [identificador](/pt-br/protocols/icmp#field-identifier) e o [checksum](/pt-br/protocols/icmp#field-checksum), e só entrega ao programa as respostas aos seus próprios pedidos.
