<!-- source: 5ad9bf57a702 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O [Neighbor Discovery](/pt-br/protocols/icmpv6) faz o trabalho do ARP, mas pergunta a um pequeno grupo em vez de a todos os dispositivos.

<SequenceDiagram
	caption="O endereço do grupo termina com os últimos 24 bits do endereço procurado."
	cites={[{ rfc: 4861, section: '7.2.2' }, { rfc: 4291, section: '2.7.1' }]}
	left="2001:db8:0:1::10"
	right="2001:db8:0:1::1"
	steps={[
		{ from: 'left', message: '[Neighbor solicitation](/pt-br/protocols/icmpv6#code-neighbor-solicitation): quem tem 2001:db8:0:1::1?', note: 'Enviada para ff02::1:ff00:1. Ela leva o endereço MAC do remetente.' },
		{ from: 'right', message: '[Neighbor advertisement](/pt-br/protocols/icmpv6#code-neighbor-advertisement): 00-00-5E-00-53-01', note: 'Enviado só ao dispositivo que perguntou.' }
	]}
/>

### Proteção contra remetentes distantes

As neighbor solicitations e os neighbor advertisements são enviados com um limite de saltos de 255, e quem recebe descarta qualquer outro valor. Um pacote que atravessou um roteador chegaria com menos, então ninguém de fora do enlace consegue forjar um. <Cite rfc={4861} section="7.1.1" />
