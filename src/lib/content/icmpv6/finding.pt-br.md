<!-- source: 800209a27eff -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

Um dispositivo procura 2001:db8:0:1::1. O fim desse endereço, 00:0001, reaparece no grupo e no destino Ethernet.

<EncapsulationDiagram
	caption="O [tipo 135](#code-neighbor-solicitation) é uma neighbor solicitation. Ela cita três destinos: um endereço MAC, um grupo e o endereço procurado."
	cites={[{ rfc: 4861, section: '4.3' }, { rfc: 4291, section: '2.7.1' }, { rfc: 2464, section: '7' }]}
	parts={[
		{ label: 'Cabeçalho Ethernet', size: 'para 33-33-FF-00-00-01', layer: 'link', grow: 1 },
		{ label: 'Cabeçalho IPv6', size: 'para ff02::1:ff00:1', layer: 'internet', grow: 1 },
		{ label: 'ICMPv6, tipo 135', size: 'alvo 2001:db8:0:1::1', layer: 'internet', grow: 1.1 }
	]}
/>

A [página do IPv6](/pt-br/protocols/ipv6#neighbors) mostra a conversa inteira, e também como um dispositivo [consegue um endereço](/pt-br/protocols/ipv6#autoconfiguration) e [descobre a MTU do caminho](/pt-br/protocols/ipv6#large). Os três usam o ICMPv6.

<Example title="Montar uma neighbor solicitation">
{#snippet c()}

O grupo e o endereço Ethernet vêm os dois do endereço procurado.

```c [nd_solicit.c] src=./c/nd_solicit.c
```

```c [nd_solicit_test.c] src=./c/nd_solicit_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra nd_solicit_test.c -o nd_solicit_test && ./nd_solicit_test
```

Ele mostra:

```text src=./c/nd_solicit_test.out
```

Se você mesmo enviar o quadro, use um limite de saltos de 255 e calcule o checksum com a [função da página do IPv6](/pt-br/protocols/ipv6#checksum).

{/snippet}
</Example>

### Só do mesmo enlace

As mensagens do Neighbor Discovery são enviadas com um limite de saltos de 255, e quem recebe as descarta se chegar qualquer outro valor. Os roteadores diminuem o limite de saltos, então uma mensagem de fora do enlace nunca pode ter esse valor. <Cite rfc={4861} section="7.1" />

Isso barra atacantes distantes, mas não um dispositivo do mesmo enlace, que ainda pode fingir ser um roteador ou um vizinho.
