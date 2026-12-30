<!-- source: 6da0270c0c67 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import TextMessageDiagram from '#lib/components/TextMessageDiagram.svelte';
</script>

### Um pedido

No HTTP/1.1, uma mensagem é texto que você consegue ler. Cada linha termina com dois bytes invisíveis, CR e LF.

<TextMessageDiagram
	caption="O pedido do diagrama de cima. 50 bytes, com os dois no fim de cada linha."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9112, section: '3' }]}
	lines={[
		{ text: 'GET /hello.txt HTTP/1.1', note: 'O [método](#table-methods), o caminho e a versão.' },
		{ text: 'Host: www.example.com', note: 'O [site](#code-host). Um servidor pode ter muitos.' },
		{ note: 'Fim dos cabeçalhos. Sem ela, o servidor continua esperando.' }
	]}
/>

O perigo está nos valores. Se um caminho ou um nome de host vem de um usuário e contém uma quebra de linha, esse usuário pode acrescentar cabeçalhos ou até um segundo pedido. <Cite rfc={9112} section="11.1" />

<Example title="Escrever um pedido" beej={['a-simple-stream-client']}>
{#snippet c()}

```c [http_request.c] src=./c/http_request.c
```

```c [http_request_test.c] src=./c/http_request_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra http_request_test.c -o http_request_test && ./http_request_test
```

Ele mostra:

```text src=./c/http_request_test.out
```

{/snippet}
</Example>

### A resposta

<TextMessageDiagram
	caption="A estrutura é a mesma. Só a primeira linha é diferente."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9112, section: '4' }, { rfc: 9110, section: '3.9' }]}
	lines={[
		{ text: 'HTTP/1.1 200 OK', note: 'A versão e o [código de status](#table-status-codes). Os programas leem o número e ignoram o texto.' },
		{ text: 'Content-Type: text/plain', note: 'O [formato](#code-content-type) do conteúdo.' },
		{ text: 'Content-Length: 14', note: 'O [tamanho](#code-content-length) do conteúdo. É assim que o cliente sabe onde ele termina.' },
		{ text: 'ETag: "v1"', note: 'A [versão](#code-etag) do conteúdo, para a próxima vez.' },
		{ note: 'Fim dos cabeçalhos. A seguir vem o conteúdo.' },
		{ text: 'Hello, world!', note: 'O conteúdo. 13 caracteres e uma quebra de linha.' }
	]}
/>

### Use uma biblioteca

O C não tem HTTP na biblioteca padrão. Em programas de verdade, use uma biblioteca que já lida com redirecionamentos, proxies, compressão e todas as versões.

| Biblioteca ou ferramenta | Para que serve |
| -------------------- | ----------------------------------------------------------------------- |
| libcurl | O cliente mais comum, com HTTP/1.1, 2 e 3, e TLS |
| nghttp2 | Quadros e streams do HTTP/2. Usada dentro da libcurl |
| nghttp3 | HTTP/3, junto com uma biblioteca QUIC |
| llhttp | O leitor de HTTP/1.1 do Node.js |
| `curl -v` | Mostra no terminal os cabeçalhos dos dois lados |

Um cliente que envia um pedido por TLS está na [página do TLS](/pt-br/protocols/tls#certificate). Os exemplos desta página são sobre as mensagens.
