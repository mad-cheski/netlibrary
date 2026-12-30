<!-- source: 8eacfa2a228b -->

As respostas vêm depois da pergunta. Cada uma tem um nome, que muitas vezes é um [ponteiro](/pt-br/protocols/dns#names) de dois bytes, depois o tipo, a classe, o tempo de vida e o tamanho dos dados.

```c [dns_lookup.c] src=./dns_lookup.c#L93-L131
```

Aqui todos os tamanhos vêm da rede. O programa compara cada um com o que resta antes de ler, porque um número errado poderia levá-lo para fora da mensagem.
