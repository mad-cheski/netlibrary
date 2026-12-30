<!-- source: 6ae1ec6a8ec5 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import TypeFieldDiagram from '#lib/components/TypeFieldDiagram.svelte';
</script>

### Tipo ou tamanho

Dois formatos de quadro dividem a mesma rede, e os dois começam com os dois endereços MAC. Quem recebe pula esses 12 bytes e lê os dois seguintes como um único número. Esse número diz qual formato o quadro usa e o que fazer com o resto.

<TypeFieldDiagram
	caption="O que quem recebe faz com três valores diferentes."
	cites={[{ rfc: 9542, section: '3' }, { rfc: 1122, section: '2.3.3', page: 25 }, { rfc: 1042, page: 3 }]}
	examples={[
		{
			value: 0x0800,
			then: '[0x0800](#code-ipv4) é o EtherType do IPv4, então ele entrega o resto do quadro ao IPv4.',
			next: [{ label: 'Pacote IPv4', layer: 'internet' }]
		},
		{
			value: 0x6000,
			then: 'Também é um EtherType, mas este dispositivo não conhece o protocolo. Ele não tem como saber o que o resto significa, então ignora o quadro.',
			next: [{ label: 'Protocolo desconhecido' }]
		},
		{
			value: 0x0054,
			then: 'Ele toma os próximos 84 bytes como dados. O número não indicou um protocolo, então ele procura essa indicação no cabeçalho LLC, no começo dos dados.',
			next: [{ label: 'Cabeçalho LLC', layer: 'link' }, { label: 'Dados' }]
		}
	]}
/>

Os dois bytes depois dos endereços podem trazer um EtherType ou o tamanho do conteúdo. As faixas não se sobrepõem: os EtherTypes começam em 0x0600 (1536) e um tamanho nunca passa de 1500, então quem recebe sempre sabe qual dos dois tem nas mãos. Os valores no meio, de 1501 a 1535, não valem para nenhum dos dois. <Cite rfc={1122} section="2.3.3" page={25} />

### Ler um quadro

<Example title="Interpretar um quadro" beej={['byte-order', 'lowlevel']}>
{#snippet c()}

Ler byte por byte funciona em qualquer CPU, não precisa de uma struct compactada e deixa explícita a conferência do tamanho.

```c [ethernet.c] src=./c/ethernet.c
```

```c [ethernet_test.c] src=./c/ethernet_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra ethernet_test.c -o ethernet_test && ./ethernet_test
```

Ele mostra:

```text src=./c/ethernet_test.out
```

O sistema tem a sua própria versão desta estrutura. `<net/ethernet.h>` declara `struct ether_header`, e os 14 bytes correspondem exatamente ao quadro.

| Campo | Membro | Observação |
| --------------- | ------------- | ------------------------------------------------------------- |
| MAC de destino | `ether_dhost` | 6 bytes, na ordem em que são enviados |
| MAC de origem | `ether_shost` | 6 bytes, na ordem em que são enviados |
| EtherType | `ether_type` | Use `ntohs()` e depois compare com `ETHERTYPE_IP` ou `ETHERTYPE_ARP` |

Neste formato, o conteúdo não tem um campo de tamanho. Um pacote curto chega completado até 46 bytes, então leia o tamanho real no protocolo que está dentro. <Cite rfc={894} page={1} />

{/snippet}
</Example>
