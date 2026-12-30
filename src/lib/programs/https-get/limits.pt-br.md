<!-- source: 6c9b52e5a5b8 -->

- **O fim é um palpite,** como no programa de HTTP. Nada compara o que chega com `Content-Length`, então uma resposta cortada pode passar despercebida. A página do TLS tem [um exemplo que percebe](/pt-br/protocols/tls#certificate).
- **Sem limite de tempo.** Um servidor que para de responder deixa o programa esperando.
- **Os pedaços não são juntados,** e páginas comprimidas não seriam legíveis. O programa não pede por elas.
- **Um pedido por conexão.** O handshake custa tempo, então clientes de verdade mantêm o canal aberto.

Em programas de verdade, `fetch()` faz tudo isso.
