<!-- source: f2504aa3d922 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

O TCP não tem mensagens, só bytes. Quem recebe uma mensagem HTTP/1.1 encontra o fim dela assim, nesta ordem: <Cite rfc={9112} section="6.3" />

1. Respostas a HEAD, e respostas 1xx, [204](#code-no-content) ou [304](#code-not-modified), nunca têm conteúdo.
2. Com `Transfer-Encoding: chunked`, cada pedaço tem o seu tamanho na frente, e um pedaço de tamanho 0 é o último.
3. Com `Content-Length`, esse é o tamanho.
4. Um pedido sem nenhum dos dois não tem conteúdo. Uma resposta sem nenhum dos dois termina quando a conexão fecha.

Se dois servidores em sequência discordarem sobre onde um pedido termina, um atacante pode esconder um segundo pedido dentro do primeiro. Isso se chama **request smuggling** (contrabando de pedidos). Uma mensagem com os dois cabeçalhos é um sinal de alerta e deve ser tratada como erro. <Cite rfc={9112} section="6.3" /> <Cite rfc={9112} section="11.2" />

<Example title="Ler uma resposta" beej={['sonofdataencap']}>
{#snippet c()}

A resposta chega em pedaços, então primeiro espere pela linha vazia. O tamanho vem do outro lado: não confie nele até conferir cada dígito. Se os cabeçalhos puderem ser lidos de duas formas, esta função não dá tamanho nenhum, porque é dessa dúvida que vive o request smuggling.

```c [http_response.c] src=./c/http_response.c
```

```c [http_response_test.c] src=./c/http_response_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra http_response_test.c -o http_response_test && ./http_response_test
```

Ele mostra:

```text src=./c/http_response_test.out
```

Defina o seu próprio limite para o tamanho dos cabeçalhos. Sem um, um servidor que nunca envia a linha vazia faz o seu programa usar cada vez mais memória.

{/snippet}
</Example>

<Example title="Juntar os pedaços">
{#snippet c()}

O tamanho de cada pedaço está em hexadecimal. Um número muito longo não pode estourar e virar um número pequeno.

```c [http_chunked.c] src=./c/http_chunked.c
```

```c [http_chunked_test.c] src=./c/http_chunked_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra http_chunked_test.c -o http_chunked_test && ./http_chunked_test
```

Ele mostra:

```text src=./c/http_chunked_test.out
```

Esta função começa do início toda vez. É simples e serve bem para respostas pequenas. Para downloads grandes, lembre onde você parou.

{/snippet}
</Example>
