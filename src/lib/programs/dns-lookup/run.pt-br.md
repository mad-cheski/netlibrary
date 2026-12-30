<!-- source: 5b0ffb70b8c7 -->

Este é o arquivo inteiro, para Linux:

```c [dns_lookup.c] src=./dns_lookup.c
```

Compile-o e pergunte a um servidor público, como 1.1.1.1 ou 8.8.8.8:

```bash
cc -std=c17 -Wall -Wextra dns_lookup.c -o dns_lookup && ./dns_lookup 1.1.1.1 example.com
```

Com um servidor de testes no mesmo computador, ele mostra:

```text src=./session.txt
```

Algumas coisas para testar:

- **Rode algumas vezes,** com alguns segundos entre elas. Com um servidor público, o número de segundos normalmente diminui, porque a resposta vem da memória dele.
- **Pergunte a um endereço que ninguém usa:** `./dns_lookup 192.0.2.1 example.com`. Depois de três perguntas e seis segundos, ele desiste.
- **Pergunte a uma porta fechada:** `./dns_lookup 127.0.0.1 example.com 5999`. Desta vez ele falha na hora, porque o [ICMP avisa](/pt-br/protocols/udp#closed).
- **Pergunte por `www.github.com`.** É um [apelido](/pt-br/protocols/dns#resolver), e o programa pula esse registro para achar o endereço.
