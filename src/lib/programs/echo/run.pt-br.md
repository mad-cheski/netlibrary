<!-- source: 1ae9672f8a53 -->

O servidor:

```c [echo_server.c] src=./echo_server.c
```

O cliente:

```c [echo_client.c] src=./echo_client.c
```

Compile os dois, e inicie o servidor:

```bash
cc -std=c17 -Wall -Wextra echo_server.c -o echo_server
cc -std=c17 -Wall -Wextra echo_client.c -o echo_client
./echo_server 7777
```

Em outro terminal, rode o cliente. Sem o `printf`, ele lê o que você digita, e Ctrl+D encerra:

```text src=./session_client.txt
```

Enquanto isso, o servidor mostra:

```text src=./session_server.txt
```

Algumas coisas para testar:

- **Inicie um segundo cliente** enquanto o primeiro está conectado. Ele se conecta, mas não recebe resposta até o primeiro sair. Por quê?
- **Pare o servidor** com Ctrl+C enquanto um cliente está conectado, e digite outra linha.
- **Rode `ss -tan`** em um terceiro terminal e procure a porta 7777. Você verá o [estado](/pt-br/protocols/tcp#codes) de cada conexão.
