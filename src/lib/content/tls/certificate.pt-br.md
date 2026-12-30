<!-- source: 7b8ab0c75366 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import PathDiagram from '#lib/components/PathDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Você nunca ouviu falar deste servidor, mas o seu sistema conhece algumas autoridades. O servidor envia todos os certificados entre o seu e o de uma delas, e o navegador confere cada assinatura.

<PathDiagram
	caption="Uma cadeia de certificados. Cada um responde pelo seguinte."
	cites={[{ rfc: 5280, section: '3.2' }, { rfc: 5280, section: '6.1' }]}
	devices={[
		{ name: 'Certificado raiz', note: 'Já está no seu sistema ou navegador' },
		{ name: 'Certificado intermediário', note: 'Enviado pelo servidor' },
		{ name: 'Certificado de www.example.com', note: 'Enviado pelo servidor' }
	]}
	links={[
		{ rows: [{ label: 'A raiz assina', value: 'o intermediário' }] },
		{ rows: [{ label: 'O intermediário assina', value: 'www.example.com' }] }
	]}
/>

O navegador só o aceita se **tudo** isto for verdade:

- cada assinatura da cadeia está certa, até uma raiz em que ele confia <Cite rfc={5280} section="6.1.3" />
- hoje está dentro das datas de cada certificado <Cite rfc={5280} section="6.1" />
- o nome no certificado é o nome que você pediu <Cite rfc={9525} section="6.3" />

### Nomes nos certificados

Um certificado pode listar vários nomes. Um asterisco substitui exatamente uma parte: `*.example.com` cobre `www.example.com`, mas não `a.b.example.com`. <Cite rfc={9525} section="6.3" /> O campo antigo chamado Common Name não pode mais ser usado para isso. Um certificado que só tem o nome ali é recusado. <Cite rfc={9525} section="2" />

### Quando o certificado está errado

<SequenceDiagram
	caption="O cliente encerra a conexão antes de enviar qualquer dado. Os navegadores mostram uma página de aviso."
	cites={[{ rfc: 9846, section: '6.2' }, { rfc: 9846, section: 'C.2' }]}
	left="Navegador"
	right="Servidor"
	steps={[
		{ from: 'left', message: '[ClientHello](#code-clienthello): quero www.example.com', note: 'O mesmo começo de sempre.' },
		{ from: 'right', message: '[Certificate](#code-certificate), assinado por si mesmo', note: 'Um servidor de testes, ou um atacante no meio. Os dois parecem iguais.' },
		{ from: 'left', message: 'Alerta 48: [unknown_ca](#code-unknown-ca)', note: 'Nenhuma raiz confiável responde por ele.' }
	]}
/>

### Use uma biblioteca

Nunca escreva a criptografia você mesmo. Use uma biblioteca, e aprenda nos exemplos abaixo o que ela faz por você.

| Biblioteca ou ferramenta | Para que serve |
| ------------------------ | -------------------------------------------------------------------- |
| OpenSSL | A mais comum. Presente em quase todo sistema Linux |
| BoringSSL, LibreSSL | Começaram como cópias do OpenSSL, com uma interface parecida |
| mbed TLS, wolfSSL | Pequenas, para microcontroladores |
| libcurl | Se você só precisa de HTTPS, ela faz tudo, inclusive o TLS |
| `openssl s_client` | Conecta pelo terminal e mostra os certificados e a cifra |

<Example title="Um cliente que confere o certificado" beej={['a-simple-stream-client']}>
{#snippet c()}

Três linhas fazem a diferença entre criptografado e seguro: a que carrega as raízes em que o seu sistema confia, a que define o nome esperado, e `SSL_VERIFY_PEER`. O nome enviado ao servidor não é uma delas. Ele só ajuda o servidor a escolher o certificado certo. No OpenSSL, um cliente **não confere o certificado** se você não pedir, e tudo parece funcionar sem isso. <Cite rfc={9846} section="C.2" />

```c [https_get.c] src=./c/https_get.c
```

O fim também importa. O programa relata um erro se a conexão fecha sem [close_notify](#code-close-notify), porque pode faltar uma parte da resposta. <Cite rfc={9846} section="6.1" />

Compile e rode:

```bash
cc -std=c17 -Wall -Wextra https_get.c -o https_get -lssl -lcrypto && ./https_get example.com
```

Para ver uma falha, use um site com um certificado vencido, como `expired.badssl.com`.

{/snippet}
{#snippet js()}

O Node.js confere o certificado e o nome por padrão. Nunca use `rejectUnauthorized: false` para fazer um erro sumir: isso desliga exatamente esta conferência.

```js [https_get.mjs] src=./js/https_get.mjs
```

O teste cria dois certificados com o comando `openssl` e mostra o que o programa recusa:

```js [https_get_test.mjs] src=./js/https_get_test.mjs
```

Rode o teste:

```bash
node https_get_test.mjs
```

Ele mostra:

```text src=./js/https_get_test.out
```

{/snippet}
</Example>
