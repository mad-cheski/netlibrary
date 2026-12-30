<!-- source: fb0fb3e4c630 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Ler um quadro

<Example title="Ler um quadro HTTP/2" beej={['sonofdataencap']}>
{#snippet c()}

O tamanho tem 24 bits, um tamanho de número que o C não tem.

```c [http2_frame.c] src=./c/http2_frame.c
```

```c [http2_frame_test.c] src=./c/http2_frame_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra http2_frame_test.c -o http2_frame_test && ./http2_frame_test
```

Ele mostra:

```text src=./c/http2_frame_test.out
```

Antes de reservar memória para o conteúdo, compare o tamanho com o limite que você anunciou. Se for maior, a RFC manda encerrar a conexão ou o stream com `FRAME_SIZE_ERROR`. <Cite rfc={9113} section="4.2" />

{/snippet}
</Example>
