<!-- source: 4400260bb060 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O navegador tem uma cópia de ontem. Ela ainda serve? Ele pergunta sem baixar tudo de novo.

<SequenceDiagram
	caption="Um pedido condicional. A resposta não tem conteúdo, então é minúscula."
	cites={[{ rfc: 9110, section: '13.1.2' }, { rfc: 9110, section: '15.4.5' }, { rfc: 9111, section: '4.3' }]}
	left="Navegador"
	right="Servidor"
	steps={[
		{ from: 'left', message: 'GET /logo.png', note: '[If-None-Match](#code-if-none-match): "v1". A minha cópia é desta versão.' },
		{ from: 'right', message: '[304 Not Modified](#code-not-modified)', note: 'Use a sua cópia. Se tivesse mudado, isto seria um [200](#code-ok) com a imagem nova.' }
	]}
/>

<Example title="Pedir só o que mudou">
{#snippet js()}

`fetch()` faz parte do Node.js e de todos os navegadores. Um navegador envia estes cabeçalhos sozinho. Em um programa, você guarda o `ETag` e o envia de volta.

```js [http_conditional.mjs] src=./js/http_conditional.mjs
```

```js [http_conditional_test.mjs] src=./js/http_conditional_test.mjs
```

Rode o teste:

```bash
node http_conditional_test.mjs
```

Ele mostra:

```text src=./js/http_conditional_test.out
```

{/snippet}
</Example>

### Quem pode guardar uma cópia

O servidor decide, no cabeçalho `Cache-Control`. <Cite rfc={9111} section="5.2.2" />

| Em `Cache-Control` | Significado |
| -------------------- | ---------------------------------------------------- |
| `max-age=3600` | Vale por uma hora sem perguntar |
| `no-cache` | Guarde, mas **pergunte toda vez** antes de usar |
| `no-store` | Não guarde |
| `private` | Só o navegador pode guardar, não um servidor compartilhado |

Os nomes são uma armadilha: `no-cache` não proíbe uma cópia. Para algo secreto, use `no-store`. Mesmo isso é um pedido aos caches, não uma garantia.
