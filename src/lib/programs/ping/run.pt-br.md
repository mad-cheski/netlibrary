<!-- source: 5c95b4a101e4 -->

Este é o arquivo inteiro, para Linux:

```c [ping.c] src=./ping.c
```

Compile-o e teste primeiro no seu próprio computador:

```bash
cc -std=c17 -Wall -Wextra ping.c -o ping && ./ping 127.0.0.1
```

Ele mostra algo assim:

```text src=./session.txt
```

Se o socket falhar com “Permission denied” (permissão negada), o seu grupo está fora da faixa em `/proc/sys/net/ipv4/ping_group_range`.

Algumas coisas para testar:

- **Compare distâncias.** Teste o seu roteador, um site do seu país e um em outro continente.
- **Teste um endereço que ninguém usa,** como 192.0.2.1, e veja o que acontece sem uma resposta.
- **Compare com o `ping` do seu sistema.** Os tempos devem ser parecidos.
