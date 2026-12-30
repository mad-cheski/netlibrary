<!-- source: 57a4ae3411f5 -->

<script>
	import Example from '#lib/components/Example.svelte';
	import FragmentDiagram from '#lib/components/FragmentDiagram.svelte';
</script>

Quando um pacote é grande demais para o próximo enlace e a [flag DF](#code-df-don-t-fragment) é 0, o roteador o divide. Cada fragmento é um pacote IPv4 completo, com o seu próprio cabeçalho. Só o destino junta os pedaços de novo.

<FragmentDiagram
	totalLength={4000}
	mtu={1500}
	caption="Um pacote de 4000 bytes dividido para a Ethernet. O [offset](#field-fragment-offset) conta unidades de 8 bytes: 185 × 8 = 1480. O [MF](#code-mf-more-fragments) só é 0 no último fragmento."
	cites={[{ rfc: 791, section: '3.2' }, { rfc: 791, section: '2.3' }]}
/>

<Example title="Ler as flags com struct iphdr" beej={['byte-order']}>
{#snippet c()}

As flags e o offset dividem 16 bits. Dois erros são comuns: testar `IP_DF` antes de chamar `ntohs()`, e esquecer que o offset conta unidades de 8 bytes.

```c [iphdr.c] src=./c/iphdr.c
```

```c [iphdr_test.c] src=./c/iphdr_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra iphdr_test.c -o iphdr_test && ./iphdr_test
```

Ele mostra:

```text src=./c/iphdr_test.out
```

{/snippet}
</Example>
