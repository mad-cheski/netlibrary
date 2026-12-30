<!-- source: 605d1e83eace -->

Este laço é o que o TCP faria por nós. O programa envia a pergunta e espera. Depois de dois segundos sem um datagrama, ou depois de um erro, ele tenta de novo, três vezes ao todo. Um datagrama que não corresponde é ignorado, e a espera recomeça.

```c [dns_lookup.c] src=./dns_lookup.c#L79-L91
```

Um `recv()` devolve uma mensagem inteira. Os laços que o TCP exige para juntar os pedaços não existem aqui.
