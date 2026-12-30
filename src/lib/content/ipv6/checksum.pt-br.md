<!-- source: 2c8c8323966b -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

O cabeçalho IPv6 não tem checksum, então os protocolos acima dele precisam proteger os endereços. [TCP](/pt-br/protocols/tcp), [UDP](/pt-br/protocols/udp) e [ICMPv6](/pt-br/protocols/icmpv6) incluem um **pseudocabeçalho** no próprio checksum: os dois endereços, o tamanho e o valor do próximo cabeçalho. Ele nunca é enviado. É também por isso que o UDP não pode deixar o seu checksum em zero, exceto em alguns túneis. <Cite rfc={8200} section="8.1" />

<Example title="Checksum com o pseudocabeçalho">
{#snippet c()}

TCP, UDP e ICMPv6 usam todos esta conta. Se o pacote tem um cabeçalho de roteamento, use o endereço do destino final.

O UDP tem duas regras a mais. Ao enviar, troque um resultado zero por 0xffff. Ao receber, descarte um datagrama cujo campo checksum é zero antes de calcular qualquer coisa. <Cite rfc={8200} section="8.1" />

```c [checksum.c] src=./c/checksum.c
```

```c [checksum_test.c] src=./c/checksum_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra checksum_test.c -o checksum_test && ./checksum_test
```

Ele mostra:

```text src=./c/checksum_test.out
```

{/snippet}
</Example>
