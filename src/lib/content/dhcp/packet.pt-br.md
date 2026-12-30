<!-- source: 1e77fbeea4dd -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Uma mensagem DHCP é o conteúdo de um datagrama UDP, mesmo quando o dispositivo ainda não tem endereço: o cabeçalho IPv4 está lá, com 0.0.0.0 como origem. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="A primeira mensagem de um dispositivo novo. Uma mensagem tem pelo menos 300 bytes, então as opções são completadas com zeros."
	cites={[{ rfc: 2131, section: '2' }, { rfc: 2131, section: '4.1' }, { rfc: 1542, section: '2.1' }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 17 diz: o conteúdo é um datagrama UDP.' },
		{ name: 'Cabeçalho UDP', layer: 'transport', header: 8, next: 'A porta de destino [67](/pt-br/protocols/udp#code-dhcp) diz: os dados são para um servidor DHCP.' },
		{ name: 'Parte fixa do DHCP', layer: 'application', header: 240, next: 'O [cookie mágico](#field-cookie) diz: a seguir vêm opções. A [opção 53](#code-message-type) dá o tipo da mensagem.' }
	]}
	data={{ label: 'Opções', size: 60 }}
/>
