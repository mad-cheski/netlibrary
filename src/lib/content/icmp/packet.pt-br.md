<!-- source: 4c99666f2b20 -->

<script>
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Uma mensagem ICMP não viaja sozinha. Ela é o conteúdo de um pacote IPv4, no lugar onde TCP ou UDP estaria, e esse pacote é o conteúdo de um quadro Ethernet. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um ping com 56 bytes de dados. O IPv4 vê 64 bytes de conteúdo e não olha dentro."
	cites={[{ rfc: 792, page: 1 }, { rfc: 791, section: '3.1' }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 1 diz: o conteúdo é uma mensagem ICMP.' },
		{ name: 'Cabeçalho ICMP', layer: 'internet', header: 8, next: 'O [tipo 8](#code-echo-request) diz: isto é um echo request, e o resto são dados para devolver.' }
	]}
	data={{ label: 'Dados', size: 56 }}
/>

Então o ICMP usa o IPv4 como se fosse uma camada acima dele. Mesmo assim, conta como parte da camada 3, porque faz um trabalho do próprio IPv4: todo dispositivo que tem IPv4 também precisa ter ICMP.
