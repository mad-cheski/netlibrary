<!-- source: 4b44208841a1 -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Uma mensagem DNS é o conteúdo de um datagrama UDP, ou viaja por uma conexão TCP, por exemplo quando é longa. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Uma pergunta por www.example.com. O nome ocupa 17 bytes, o tipo 2 e a classe 2."
	cites={[{ rfc: 1035, section: '4.1.2' }, { rfc: 1035, section: '4.2.1' }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 17 diz: o conteúdo é um datagrama UDP.' },
		{ name: 'Cabeçalho UDP', layer: 'transport', header: 8, next: 'A porta de destino [53](/pt-br/protocols/udp#code-dns) diz: os dados são para o servidor DNS.' },
		{ name: 'Cabeçalho DNS', layer: 'application', header: 12, next: 'O [número de perguntas](#field-qdcount) 1 diz: a seguir vem uma [pergunta](#field-question).' }
	]}
	data={{ label: 'Pergunta', size: 21 }}
/>
