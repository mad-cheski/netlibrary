<!-- source: 0d4362d15006 -->

<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

Cada cabeçalho indica o próximo. Quem recebe segue a corrente até encontrar algo que não é um cabeçalho de extensão.

<EncapsulationDiagram
	caption="Um fragmento de um datagrama UDP. O próximo cabeçalho [44](#code-fragment) anuncia o cabeçalho de fragmento, e [17](#code-udp) anuncia UDP."
	cites={[{ rfc: 8200, section: '4' }, { rfc: 8200, section: '4.5' }]}
	parts={[
		{ label: 'Cabeçalho IPv6', size: '40 bytes, próximo cabeçalho 44', layer: 'internet', grow: 3 },
		{ label: 'Cabeçalho de fragmento', size: '8 bytes, próximo cabeçalho 17', layer: 'internet', grow: 3 },
		{ label: 'Datagrama UDP', size: 'primeiro pedaço', grow: 4 }
	]}
/>

No IPv4, o tamanho do cabeçalho diz onde os dados começam. No IPv6, você precisa seguir a corrente de cabeçalhos de extensão, e cada tamanho nela vem da rede. Só o primeiro fragmento de um pacote contém o cabeçalho do protocolo de cima, e os dados dele estão incompletos.

<Example title="Encontrar o conteúdo">
{#snippet c()}

Antes de ler um cabeçalho TCP ou UDP a partir do resultado, confira se `length` é grande o bastante para ele.

```c [ipv6.c] src=./c/ipv6.c
```

```c [ipv6_test.c] src=./c/ipv6_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra ipv6_test.c -o ipv6_test && ./ipv6_test
```

Ele mostra:

```text src=./c/ipv6_test.out
```

{/snippet}
</Example>
