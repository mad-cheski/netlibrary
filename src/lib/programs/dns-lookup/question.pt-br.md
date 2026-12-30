<!-- source: 5691b70a11ba -->

Uma mensagem DNS começa com um [cabeçalho](/pt-br/protocols/dns#header) de 12 bytes. Depois vem a pergunta: o nome, o seu tipo e a sua classe. No nome, cada parte tem [o seu tamanho na frente](/pt-br/protocols/dns#names) em vez de um ponto depois dela.

```c [dns_lookup.c] src=./dns_lookup.c#L1-L52
```

Para `www.example.com`, o nome vira `3 www 7 example 3 com 0`. Os números são escritos byte por byte, com o mais significativo primeiro, então o programa funciona em qualquer processador.
