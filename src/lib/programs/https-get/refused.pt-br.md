<!-- source: bb9a8f9b5707 -->

Um programa que aceita qualquer certificado é criptografado, mas pode estar falando com um impostor. O site badssl.com tem endereços errados de propósito:

| Comando | Erro | Por quê |
| ------------------------------------------ | ------------------------------ | -------------------------------------------- |
| `node https_get.mjs expired.badssl.com` | `CERT_HAS_EXPIRED` | O último dia de validade já passou |
| `node https_get.mjs wrong.host.badssl.com` | `ERR_TLS_CERT_ALTNAME_INVALID` | O certificado é para outro nome |
| `node https_get.mjs untrusted-root.badssl.com` | `SELF_SIGNED_CERT_IN_CHAIN` | A cadeia termina em uma raiz em que ninguém confia |

Se em vez disso aparecer `ECONNRESET`, tente de novo: esse site às vezes derruba conexões.

Você vai encontrar o conselho de usar `rejectUnauthorized: false` para fazer esses erros sumirem. Eles somem, porque isso desliga a conferência. Aí qualquer um no caminho pode responder no lugar do site.
