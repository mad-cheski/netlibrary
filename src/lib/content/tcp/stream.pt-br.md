<!-- source: 19589aed04e6 -->

<script>
	import Example from '#lib/components/Example.svelte';
</script>

Cada byte tem um número. O [número de sequência](#field-sequence) diz onde os dados de um segmento se encaixam, e o [número de confirmação](#field-acknowledgment) diz qual byte quem recebe espera em seguida.

### Bytes, não mensagens

O TCP entrega um stream, então uma leitura devolve os bytes que por acaso já estão lá, não uma mensagem inteira. Este é o erro que quase todo mundo comete uma vez. Continue lendo até ter o que você precisa.

Em um protocolo de verdade, envie o tamanho de cada mensagem primeiro, ou termine-a com um caractere que não possa aparecer dentro dela.

<Example title="Ler um número exato de bytes" beej={['sendrecv', 'sendall']}>
{#snippet c()}

`recv()` devolve o que chegou até agora, e `send()` pode aceitar só uma parte dos dados. Os dois precisam de um laço.

```c [tcp_socket.c] src=./c/tcp_socket.c
```

```c [tcp_socket_test.c] src=./c/tcp_socket_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra tcp_socket_test.c -o tcp_socket_test && ./tcp_socket_test
```

Ele mostra:

```text src=./c/tcp_socket_test.out
```

`MSG_NOSIGNAL` não existe em todos os sistemas. Onde ele falta, procure a opção de socket `SO_NOSIGPIPE`, ou ignore o sinal `SIGPIPE`.

{/snippet}
{#snippet js()}

O Node.js entrega os dados em pedaços de qualquer tamanho. A classe abaixo guarda o que sobra de um pedaço para a próxima leitura. Não há laço para enviar, porque `socket.write()` guarda o resto e o envia depois.

```js [tcp_socket.mjs] src=./js/tcp_socket.mjs
```

```js [tcp_socket_test.mjs] src=./js/tcp_socket_test.mjs
```

Rode o teste:

```bash
node tcp_socket_test.mjs
```

Ele mostra:

```text src=./js/tcp_socket_test.out
```

{/snippet}
</Example>

### Quando os números acabam

Há 2³² números, cerca de 4,3 bilhões, e depois do último vem o zero de novo. Uma comparação entre dois deles precisa levar isso em conta.

<Example title="Comparar números de sequência">
{#snippet c()}

`a < b` dá errado quando os números dão a volta. Em vez disso, subtraia um do outro.

```c [tcp_sequence.c] src=./c/tcp_sequence.c
```

```c [tcp_sequence_test.c] src=./c/tcp_sequence_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra tcp_sequence_test.c -o tcp_sequence_test && ./tcp_sequence_test
```

Ele mostra:

```text src=./c/tcp_sequence_test.out
```

{/snippet}
</Example>
