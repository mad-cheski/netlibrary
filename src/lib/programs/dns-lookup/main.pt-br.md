<!-- source: 2bb7407876f7 -->

O ID vem de `getrandom()`, porque precisa ser impossível de adivinhar. Os últimos quatro bits das flags contêm o [resultado](/pt-br/protocols/dns#codes): zero é bom, e três significa que o nome não existe.

```c [dns_lookup.c] src=./dns_lookup.c#L133-L184
```
