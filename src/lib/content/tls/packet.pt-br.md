<!-- source: acc75eb20657 -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um registro TLS é o conteúdo de uma conexão TCP, e leva os dados de outro protocolo, como o [HTTP](/pt-br/protocols/http). Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um registro que enche um quadro. Registros maiores se espalham por vários segmentos TCP. Os 17 bytes no fim são o [tipo interno](#field-inner-type) e o [selo](#field-tag)."
	cites={[{ rfc: 9846, section: '5.2' }, { rfc: 5116, section: '5.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 6 diz: o conteúdo é um segmento TCP.' },
		{ name: 'Cabeçalho TCP', layer: 'transport', header: 20, next: 'A porta de destino [443](/pt-br/protocols/tcp#code-https) diz: os dados são para um servidor que fala TLS.' },
		{ name: 'Cabeçalho TLS', layer: 'application', header: 5, trailer: 17, trailerName: 'Tipo, selo', next: 'O [tipo de conteúdo](#field-type) [23](#code-application-data) diz: o conteúdo são dados criptografados.' }
	]}
	data={{ label: 'Dados criptografados', size: 1438 }}
/>
