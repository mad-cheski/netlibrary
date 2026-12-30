<!-- source: 214207658f57 -->

`connect()` de `node:tls` faz dois trabalhos: abre uma conexão TCP, que por baixo é um socket `SOCK_STREAM`, e faz o [handshake](/pt-br/protocols/tls#handshake) nela. O evento `secureConnect` só vem se o certificado estiver certo. Se não estiver, `once()` lança o erro.

```js [https_get.mjs] src=./https_get.mjs#L1-L19
```

- **`servername`** viaja na primeira mensagem, porque um servidor pode ter muitos sites e precisa escolher o certificado certo. Sem ele, muitos servidores encerram o handshake. A página do TLS mostra [como eles o leem](/pt-br/protocols/tls#site-name).
- **`ALPNProtocols`** diz que falamos HTTP/1.1. Um cliente que também oferece `h2` pode receber HTTP/2, que não é texto.
