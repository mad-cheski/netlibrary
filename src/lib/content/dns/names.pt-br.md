<!-- source: 6ad99a3cc29c -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

Os pontos não são enviados. Cada parte do nome tem o seu tamanho na frente, e um zero marca o fim. Quando um nome aparece de novo, dois bytes apontam para o primeiro.

<EncapsulationDiagram
	caption="Uma resposta que usa o nome duas vezes. Um ponteiro começa com dois bits em 1. Os outros 14 dizem onde continuar a leitura, então 0xC00C significa byte 12."
	cites={[{ rfc: 1035, section: '4.1.2' }, { rfc: 1035, section: '4.1.4' }]}
	parts={[
		{ label: '3 www', size: 'byte 12', layer: 'application', grow: 1 },
		{ label: '7 example', size: 'byte 16', layer: 'application', grow: 1.4 },
		{ label: '3 com', size: 'byte 24', layer: 'application', grow: 1 },
		{ label: '0', size: 'byte 28', layer: 'application', grow: 0.9 },
		{ label: 'Tipo, classe', size: '4 bytes', grow: 1.3 },
		{ label: '0xC00C', size: 'ver byte 12', layer: 'application', grow: 1.3 }
	]}
/>

<Example title="Montar uma pergunta" beej={['byte-order']}>
{#snippet c()}

O tamanho na frente de cada parte ocupa o lugar dos pontos.

```c [dns_query.c] src=./c/dns_query.c
```

```c [dns_query_test.c] src=./c/dns_query_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra dns_query_test.c -o dns_query_test && ./dns_query_test
```

Ele mostra:

```text src=./c/dns_query_test.out
```

O ID precisa ser impossível de adivinhar. Pegue-o do sistema com `getrandom()` ou `arc4random()`, nunca de `rand()` ou de um contador. <Cite rfc={5452} section="9.2" />

{/snippet}
</Example>

### Seguir um ponteiro

Ponteiros são a armadilha clássica de quem lê DNS. Uma mensagem pode conter um ponteiro para si mesma, e um laço descuidado nunca termina. Nesta função, cada ponteiro precisa levar mais para trás do que o anterior.

<Example title="Ler um nome">
{#snippet c()}

```c [dns_name.c] src=./c/dns_name.c
```

```c [dns_name_test.c] src=./c/dns_name_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra dns_name_test.c -o dns_name_test && ./dns_name_test
```

Ele mostra:

```text src=./c/dns_name_test.out
```

{/snippet}
</Example>

### Ler a resposta

<Example title="Juntar os endereços">
{#snippet c()}

Para pular um nome, não é preciso seguir o ponteiro: ele é sempre o fim do nome.

```c [dns_answer.c] src=./c/dns_answer.c
```

```c [dns_answer_test.c] src=./c/dns_answer_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra dns_answer_test.c -o dns_answer_test && ./dns_answer_test
```

Ele mostra:

```text src=./c/dns_answer_test.out
```

Antes de confiar em uma resposta, confira também se ela veio do servidor a quem você perguntou e se repete a sua pergunta. <Cite rfc={5452} section="9.1" /> Este exemplo aceita todos os endereços da resposta. Um resolvedor completo também confere se cada registro pertence ao nome que você pediu, ou a um nome para onde os apelidos dele levam.

{/snippet}
</Example>
