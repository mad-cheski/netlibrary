<!-- source: cb7c3dece095 -->

Um **socket** é um número que representa uma ponta da conversa. `socket()` o cria, e nada sai ainda. É `connect()` que envia o primeiro pacote e espera a resposta.

```c [http_get.c] src=./http_get.c#L26-L39
```

O laço importa. Se o primeiro endereço não responde, o próximo pode responder. Um socket que falhou não pode ser usado de novo, então cada tentativa ganha um novo.
