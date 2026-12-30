<!-- source: 55d99b92b8f7 -->

<script>
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O seu dispositivo faz uma pergunta e recebe uma resposta. Todo o trabalho acontece no resolvedor.

<SequenceDiagram
	caption="Uma busca, vista do seu dispositivo. RD e RA são [flags](#table-flags) do cabeçalho."
	cites={[{ rfc: 1034, section: '4.3.1' }, { rfc: 1034, section: '5.3.1' }]}
	left="Seu dispositivo"
	right="Resolvedor"
	steps={[
		{ from: 'left', message: 'www.example.com, [tipo A](#code-a)?', note: 'Que endereço IPv4 ele tem? [RD](#code-rd-recursion-desired) está ligado: por favor, encontre a resposta completa.' },
		{ from: 'right', message: '192.0.2.80, válido por 300 segundos', note: 'Código [NOERROR](#code-noerror). [RA](#code-ra-recursion-available) está ligado: este servidor faz buscas completas.' }
	]}
/>

### Perguntar a partir de um programa

Um nome pode ter vários endereços, das duas versões do IP. Tente na ordem em que você os recebe até um deles conectar.

<Example title="Buscar um nome" beej={['getaddrinfoprepare-to-launch', 'getaddrinfoman']}>
{#snippet c()}

```c [lookup.c] src=./c/lookup.c
```

```c [lookup_test.c] src=./c/lookup_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra lookup_test.c -o lookup_test && ./lookup_test
```

Ele mostra:

```text src=./c/lookup_test.out
```

O teste usa endereços em vez de nomes, então dá o mesmo resultado sem rede. Com um nome de verdade, a chamada pode travar por vários segundos. Não a deixe na thread que desenha a sua interface.

Um programa normal não monta mensagens DNS. Ele chama `getaddrinfo()`, que também olha arquivos locais e as configurações do sistema.

| Função ou cabeçalho | Para que serve |
| --------------------- | --------------------------------------------------------------------------- |
| `getaddrinfo()` | Em `<netdb.h>`. De nome para endereços. A escolha certa para quase todo mundo |
| `getnameinfo()` | Em `<netdb.h>`. De endereço para nome |
| `gethostbyname()` | Obsoleta. Não use em código novo |
| `res_query()` | Em `<resolv.h>`. Devolve a resposta crua, para tipos como MX e TXT |
| `<arpa/nameser.h>` | Constantes como `ns_t_a`, `ns_t_mx` e `ns_r_nxdomain` |

{/snippet}
{#snippet js()}

`lookup()` pergunta ao sistema operacional, como `getaddrinfo()` em C. Ela não trava o programa. Para outros tipos de registro, como MX e TXT, o mesmo módulo tem `resolveMx()` e `resolveTxt()`, que perguntam direto a um servidor DNS.

O teste usa endereços em vez de nomes, então dá o mesmo resultado sem rede.

```js [lookup.mjs] src=./js/lookup.mjs
```

```js [lookup_test.mjs] src=./js/lookup_test.mjs
```

Rode o teste:

```bash
node lookup_test.mjs
```

Ele mostra:

```text src=./js/lookup_test.out
```

{/snippet}
</Example>
