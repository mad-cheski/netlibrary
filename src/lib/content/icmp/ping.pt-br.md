<!-- source: f46c27e48a82 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O ping mede o tempo entre um pedido e a sua resposta.

<SequenceDiagram
	caption="Dois echo requests. O [identificador](#field-identifier) continua o mesmo, e o [número de sequência](#field-sequence) aumenta."
	cites={[{ rfc: 792, page: 14 }]}
	left="192.0.2.10"
	right="198.51.100.7"
	steps={[
		{ from: 'left', message: 'Echo request, sequência 1', note: '[Tipo 8](#code-echo-request), código 0, com 56 bytes de dados.' },
		{ from: 'right', message: 'Echo reply, sequência 1', note: '[Tipo 0](#code-echo-reply), com o mesmo identificador e os mesmos dados.' },
		{ from: 'left', message: 'Echo request, sequência 2', note: '[Tipo 8](#code-echo-request) de novo, para o próximo pedido.' },
		{ from: 'right', message: 'Echo reply, sequência 2', note: 'O número associa a resposta ao seu pedido.' }
	]}
/>

Todo host precisa responder a echo requests, e a resposta precisa incluir todos os dados recebidos. Um host pode ignorar echo requests enviados a um endereço de broadcast ou multicast. <Cite rfc={1122} section="3.2.2.6" page={42} />

<Example title="Montar um echo request">
{#snippet c()}

Ponha zero no campo checksum, calcule sobre a mensagem inteira e só então guarde o resultado.

```c [icmp.c] src=./c/icmp.c
```

```c [icmp_test.c] src=./c/icmp_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra icmp_test.c -o icmp_test && ./icmp_test
```

Ele mostra:

```text src=./c/icmp_test.out
```

{/snippet}
</Example>

O [programa de ping](/pt-br/programs/ping) envia estas mensagens de verdade e explica cada passo.
