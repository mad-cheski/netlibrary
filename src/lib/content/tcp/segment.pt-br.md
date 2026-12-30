<!-- source: 1a9e9d68848b -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um segmento TCP é o conteúdo de um pacote IP. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um segmento cheio, sem opções. 1460 bytes é o máximo que cabe em um quadro com IPv4."
	cites={[{ rfc: 9293, section: '3.1' }, { rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 6 diz: o conteúdo é um segmento TCP.' },
		{ name: 'Cabeçalho TCP', layer: 'transport', header: 20, next: 'A [porta de destino](#field-destination-port) diz qual programa recebe os dados. O [offset dos dados](#field-data-offset) diz onde os dados começam.' }
	]}
	data={{ label: 'Dados', size: 1460 }}
/>

### Quantos dados cabem

O **MSS** é a maior quantidade de dados que um lado aceita em um segmento. Ele é anunciado no SYN e não inclui os cabeçalhos. <Cite rfc={9293} section="3.7.1" />

| Situação | MSS |
| --------------------------------- | ----------- |
| Ethernet com IPv4: 1500 − 40 | 1460 bytes |
| Ethernet com IPv6: 1500 − 60 | 1440 bytes |
| Não anunciado, IPv4 | 536 bytes |
| Não anunciado, IPv6 | 1220 bytes |
