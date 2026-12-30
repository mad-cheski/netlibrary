<!-- source: 7fc8fc4448bd -->

`send()` copia os dados para o sistema, e o sistema os envia quando puder. Se o buffer dele está quase cheio, ele aceita só uma parte e devolve quanto. O programa precisa voltar com o resto.

```c [http_get.c] src=./http_get.c#L57-L68
```

`MSG_NOSIGNAL` é para o caso em que o outro lado já fechou. Sem ele, o sistema encerraria o programa inteiro em vez de devolver um erro.
