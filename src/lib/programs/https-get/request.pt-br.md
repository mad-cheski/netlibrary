<!-- source: c11c1efdc3d3 -->

Nada aqui sabe do TLS. Essa é a ideia: um programa que funciona sobre TCP precisa de poucas mudanças.

```js [https_get.mjs] src=./https_get.mjs#L41-L45
```

Como no programa em C, um espaço ou uma quebra de linha no caminho é recusado, porque poderia acrescentar linhas ao pedido.
