<!-- source: 5e7b82f7cbd8 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


O ping envia uma pequena mensagem [ICMP](/pt-br/protocols/icmp), e todo host precisa devolvê-la. Não há porta nem programa do outro lado: quem responde é o próprio sistema.

<SequenceDiagram
	caption="Um pedido que é respondido, e um que não é."
	cites={[{ rfc: 792, page: 14 }, { rfc: 1122, section: '3.2.2.6', page: 42 }]}
	left="O seu programa"
	right="Host"
	steps={[
		{ from: 'left', message: 'Echo request, sequência 1', note: 'sendto(), e o relógio começa.' },
		{ from: 'right', message: 'Echo reply, sequência 1', note: 'recv() retorna, e o relógio para.' },
		{ from: 'left', message: 'Echo request, sequência 2', note: 'Perdido no caminho. Depois de um segundo, o programa segue em frente.', stopped: true }
	]}
/>
