<!-- source: e4076a902f2f -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Uma concessão de 24 horas, se ninguém responder às renovações. Normalmente o servidor responde à primeira, e a contagem recomeça.

<EncapsulationDiagram
	timeline
	caption="A vida de uma concessão, fora de escala. O dispositivo pede mais tempo na metade dela, muito antes de acabar."
	cites={[{ rfc: 2131, section: '4.4.5' }]}
	parts={[
		{ label: 'BOUND', size: '0 a 12 horas', layer: 'application', grow: 2.4 },
		{ label: 'RENEWING', size: '12 a 21 horas', layer: 'application', grow: 1.8 },
		{ label: 'REBINDING', size: '21 a 24 horas', layer: 'application', grow: 1.3 },
		{ label: 'Sem endereço', size: 'depois de 24 horas', grow: 1.2 }
	]}
/>

- **[BOUND](#code-bound):** o dispositivo usa o endereço e fica quieto.
- **[RENEWING](#code-renewing):** ele pede ao servidor que lhe deu o endereço, diretamente e não por broadcast.
- **[REBINDING](#code-rebinding):** aquele servidor não respondeu, então ele pede a qualquer servidor por broadcast.
- **Sem endereço:** a concessão acabou. O dispositivo precisa parar de usar o endereço na hora e começar do início.

<SequenceDiagram
	caption="Uma renovação normal usa duas mensagens."
	cites={[{ rfc: 2131, section: '4.4.5' }]}
	left="Dispositivo"
	right="Servidor DHCP"
	steps={[
		{ from: 'left', message: '[REQUEST](#code-request): posso ficar com 192.0.2.10?', note: 'Metade da concessão já passou.', states: ['[RENEWING](#code-renewing)'] },
		{ from: 'right', message: '[ACK](#code-ack): sim, por mais 24 horas', note: 'O dispositivo pode usar o endereço sem interrupção.', states: ['[BOUND](#code-bound)'] }
	]}
/>

### A concessão em números

| Momento | Padrão | Em uma concessão de 24 horas |
| -------------------------- | -------------------------- | ------------------------- |
| T1, início de RENEWING | 50% da concessão | 12 horas |
| T2, início de REBINDING | 87,5% da concessão | 21 horas |
| Fim da concessão | 100% | 24 horas |

O servidor pode escolher outros valores. <Cite rfc={2131} section="4.4.5" /> Uma concessão de 0xFFFFFFFF segundos nunca termina.

<Example title="Calcular os tempos de renovação">
{#snippet c()}

O servidor pode enviar T1 e T2. Se não enviar, ou se não fizerem sentido, use os valores padrão.

```c [dhcp_lease.c] src=./c/dhcp_lease.c
```

```c [dhcp_lease_test.c] src=./c/dhcp_lease_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra dhcp_lease_test.c -o dhcp_lease_test && ./dhcp_lease_test
```

Ele mostra:

```text src=./c/dhcp_lease_test.out
```

Conte o tempo com `clock_gettime(CLOCK_BOOTTIME, …)` no Linux. O relógio normal pode ser ajustado, e lá o `CLOCK_MONOTONIC` para enquanto o computador dorme.

{/snippet}
</Example>
