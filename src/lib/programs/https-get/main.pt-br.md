<!-- source: 104ddab0107f -->

O pedido é conferido primeiro, antes que qualquer coisa saia. Depois, `pipeline()` leva a resposta até a tela, pedaço por pedaço, até o servidor fechar a conexão. Todo erro, do certificado à rede, termina no mesmo `catch`.

```js [https_get.mjs] src=./https_get.mjs#L47-L62
```
