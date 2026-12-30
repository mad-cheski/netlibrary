<!-- source: ba3750ccf5e9 -->

- **Só IPv4.** Para endereços IPv6, a pergunta precisa do tipo 28 (AAAA), e os dados têm 16 bytes.
- **Só respostas curtas.** Se a resposta não cabe em 512 bytes, o servidor liga uma [flag](/pt-br/protocols/dns#size). Este programa então desiste, e um completo perguntaria de novo por TCP.
- **Ele acredita no servidor.** Não confere se cada registro pertence ao nome, e não verifica assinaturas.

Para todo o resto, use `getaddrinfo()`, como faz o programa [HTTP GET](/pt-br/programs/http-get).
