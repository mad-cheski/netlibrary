<!-- source: 9b40f6c3c17b -->

<script>
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="Uma busca de DNS. A resposta troca as duas portas de lugar."
	cites={[{ rfc: 768, page: 1 }, { rfc: 1035, section: '4.2.1' }]}
	left="Cliente, porta 50000"
	right="Servidor DNS, porta 53"
	steps={[
		{ from: 'left', message: 'Da porta 50000 para a [porta 53](#code-dns)', note: 'Qual é o endereço de example.com? O cliente escolheu a porta 50000, uma [porta dinâmica](#code-dynamic-ports), para esta pergunta.' },
		{ from: 'right', message: 'Da porta 53 para a porta 50000', note: 'A resposta. A porta diz ao host do cliente qual programa está esperando por ela.' }
	]}
/>

### Um envio, um recebimento

Cada envio cria um datagrama, e cada recebimento devolve um. Os limites entre as mensagens são mantidos, diferente do que acontece no [TCP](/pt-br/protocols/tcp#stream).

<Example title="Enviar e receber datagramas" beej={['sendtorecv', 'datagram']}>
{#snippet c()}

`sendto()` cria um datagrama, e `recvfrom()` devolve um. Se o seu buffer for pequeno demais, o resto do datagrama se perde. No Linux, `MSG_TRUNC` faz a chamada devolver o tamanho verdadeiro, para que você perceba. O teste depende disso, então é feito para Linux.

```c [udp_socket.c] src=./c/udp_socket.c
```

```c [udp_socket_test.c] src=./c/udp_socket_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra udp_socket_test.c -o udp_socket_test && ./udp_socket_test
```

Ele mostra:

```text src=./c/udp_socket_test.out
```

Receber zero bytes não é um erro: é um datagrama sem dados.

{/snippet}
{#snippet js()}

O Node.js entrega cada datagrama a uma função que trata o evento, sempre inteiro, então não existe um buffer que possa ser pequeno demais.

```js [udp_socket.mjs] src=./js/udp_socket.mjs
```

```js [udp_socket_test.mjs] src=./js/udp_socket_test.mjs
```

Rode o teste:

```bash
node udp_socket_test.mjs
```

Ele mostra:

```text src=./js/udp_socket_test.out
```

{/snippet}
</Example>
