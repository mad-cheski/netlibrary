<!-- source: 7b32dda509ef -->

O pedido é texto puro. A primeira linha diz o que você quer, `Host` diz de qual site, e uma linha vazia marca o fim. Cada linha termina com `\r\n`.

```c [http_get.c] src=./http_get.c#L41-L55
```

`Connection: close` mantém o programa simples: o servidor fecha a conexão depois da página, então o fim dos dados é o fim da resposta. A conferência no começo importa quando o caminho vem de outra pessoa. Com uma quebra de linha nele, ela poderia [acrescentar um pedido próprio](/pt-br/protocols/http#messages).
