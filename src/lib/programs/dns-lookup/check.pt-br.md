<!-- source: 7c51172908cb -->

Qualquer um pode enviar um datagrama e fingir ser o servidor. Por isso, a resposta precisa ter o ID aleatório da pergunta e repetir a própria pergunta. Um atacante que não consegue ver a pergunta tem que adivinhar.

```c [dns_lookup.c] src=./dns_lookup.c#L70-L77
```
