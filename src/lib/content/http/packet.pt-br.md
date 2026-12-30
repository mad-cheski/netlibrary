<!-- source: 0d907c2bab2c -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Este é o caminho inteiro de um pedido de página web: cinco protocolos, um dentro do outro. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um pedido de 50 bytes por HTTPS vira um quadro de 130. O próximo diagrama mostra os 50 bytes. O HTTP/3 usa UDP e QUIC em vez de TCP."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9846, section: '5.2' }, { rfc: 9293, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 6 diz: o conteúdo é um segmento TCP.' },
		{ name: 'Cabeçalho TCP', layer: 'transport', header: 20, next: 'A porta de destino [443](/pt-br/protocols/tcp#code-https) diz: os dados são para um servidor web, por TLS.' },
		{ name: 'Cabeçalho TLS', layer: 'application', header: 5, trailer: 17, trailerName: 'Tipo, selo', next: 'O [tipo de conteúdo](/pt-br/protocols/tls#field-type) [23](/pt-br/protocols/tls#code-application-data) diz: o conteúdo está criptografado. Só o servidor consegue abri-lo.' }
	]}
	data={{ label: 'Pedido HTTP', size: 50 }}
/>
