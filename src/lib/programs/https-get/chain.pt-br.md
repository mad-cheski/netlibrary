<!-- source: 011345e883fa -->

O certificado do site é assinado por uma autoridade, que tem um certificado assinado por outra, e assim por diante. Cada objeto aponta para o seu emissor, então um laço consegue seguir a [cadeia](/pt-br/protocols/tls#certificate).

```js [https_get.mjs] src=./https_get.mjs#L21-L30
```

O laço para quando não há emissor, ou quando vê um certificado de novo, porque uma raiz assina a si mesma. A lista vem quase toda do que o servidor enviou, e pode ser diferente do caminho que o Node.js conferiu. Para `example.com`, a última linha abaixo não é a raiz em que o seu computador confia, mas uma cópia dela assinada por uma autoridade mais antiga, para computadores antigos.
