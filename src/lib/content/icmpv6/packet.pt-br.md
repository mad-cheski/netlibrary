<!-- source: c1fa9c20ec3d -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Uma mensagem ICMPv6 é o conteúdo de um pacote IPv6, no lugar onde TCP ou UDP estaria. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Uma neighbor solicitation com o endereço MAC do remetente como opção."
	cites={[{ rfc: 4443, section: '2.1' }, { rfc: 4861, section: '4.3' }, { rfc: 2464, section: '3' }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x86DD](/pt-br/protocols/ethernet#code-ipv6) diz: o conteúdo é um pacote IPv6.' },
		{ name: 'Cabeçalho IPv6', layer: 'internet', header: 40, next: 'O [próximo cabeçalho](/pt-br/protocols/ipv6#field-next-header) [58](/pt-br/protocols/ipv6#code-icmpv6) diz: o conteúdo é uma mensagem ICMPv6.' },
		{ name: 'Mensagem ICMPv6', layer: 'internet', header: 24, next: 'O [tipo 135](#code-neighbor-solicitation) diz: isto é uma neighbor solicitation. A opção é do tipo [1](#code-source-link-layer-address).' }
	]}
	data={{ label: 'Opção', size: 8 }}
/>
