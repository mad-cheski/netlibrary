<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

The browser has a copy from yesterday. Is it still good? It asks without downloading everything again.

<SequenceDiagram
	caption="A conditional request. The answer has no content, so it is tiny."
	cites={[{ rfc: 9110, section: '13.1.2' }, { rfc: 9110, section: '15.4.5' }, { rfc: 9111, section: '4.3' }]}
	left="Browser"
	right="Server"
	steps={[
		{ from: 'left', message: 'GET /logo.png', note: '[If-None-Match](#code-if-none-match): "v1". My copy is this version.' },
		{ from: 'right', message: '[304 Not Modified](#code-not-modified)', note: 'Use your copy. If it had changed, this would be a [200](#code-ok) with the new image.' }
	]}
/>

<Example title="Asking only for what changed">
{#snippet js()}

`fetch()` is part of Node.js and of every browser. A browser sends these headers by itself. In a program, you keep the `ETag` and send it back.

```js [http_conditional.mjs] src=./js/http_conditional.mjs
```

```js [http_conditional_test.mjs] src=./js/http_conditional_test.mjs
```

Run the test:

```bash
node http_conditional_test.mjs
```

It prints:

```text src=./js/http_conditional_test.out
```

{/snippet}
</Example>

### Who may keep a copy

The server decides, in the `Cache-Control` header. <Cite rfc={9111} section="5.2.2" />

| In `Cache-Control`   | Meaning |
| -------------------- | ---------------------------------------------------- |
| `max-age=3600`       | Good for one hour without asking |
| `no-cache`           | Keep it, but **ask every time** before using it |
| `no-store`           | Do not keep it |
| `private`            | Only the browser may keep it, not a shared server |

The names are a trap: `no-cache` does not forbid a copy. For something secret, use `no-store`. Even that is a request to the caches, not a guarantee.
