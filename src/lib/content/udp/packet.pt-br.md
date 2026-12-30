<!-- source: ea800e08ff9b -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um datagrama UDP é o conteúdo de um pacote IP. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="1472 bytes é o máximo que cabe em um quadro com IPv4."
	cites={[{ rfc: 768, page: 3 }, { rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 17 diz: o conteúdo é um datagrama UDP.' },
		{ name: 'Cabeçalho UDP', layer: 'transport', header: 8, next: 'A [porta de destino](#field-destination-port) diz qual programa recebe os dados.' }
	]}
	data={{ label: 'Dados', size: 1472 }}
/>

### Limites de tamanho

| Limite | Valor | Fonte |
| ------------------------------------- | ------------ | ------------------------------------ |
| Menor datagrama, sem dados | 8 bytes | <Cite rfc={768} page={2} /> |
| Máximo de dados em um datagrama sobre IPv4 | 65.507 bytes | <Cite rfc={8085} section="1" /> |
| Máximo de dados em um datagrama sobre IPv6 | 65.527 bytes | <Cite rfc={8085} section="1" /> |

Estes limites não são um bom objetivo. Um datagrama maior que a MTU do caminho é dividido em fragmentos, e perder um fragmento perde tudo. Algumas redes descartam qualquer fragmento, então os programas devem manter cada datagrama pequeno o bastante para um pacote. <Cite rfc={8085} section="3.2" />
