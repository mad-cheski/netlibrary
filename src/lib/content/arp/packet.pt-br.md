<!-- source: c9e52913b22b -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um pacote ARP é o conteúdo de um quadro Ethernet. Ele não fica dentro de um pacote IPv4: ele ocupa o lugar onde o pacote IPv4 estaria. É por isso que os roteadores não o encaminham.

<NestingDiagram
	caption="ARP sobre Ethernet. O conteúdo tem pelo menos 46 bytes, então a Ethernet preenche o espaço que sobra depois dos 28 bytes do ARP."
	cites={[{ rfc: 826 }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0806](/pt-br/protocols/ethernet#code-arp) diz: o conteúdo é um pacote ARP.' },
		{ name: 'Pacote ARP', layer: 'link', header: 28, next: 'A [operação](#field-operation) diz se é um pedido ou uma resposta.' }
	]}
	data={{ label: 'Preenchimento', size: 18 }}
/>
