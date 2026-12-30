<!-- source: 14867a1d819a -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="O aviso vem do ICMP, não do UDP."
	cites={[{ rfc: 1122, section: '4.1.3.1', page: 77 }, { rfc: 1122, section: '4.1.3.3', page: 78 }]}
	left="Cliente"
	right="Host"
	steps={[
		{ from: 'left', message: 'Datagrama para a porta 9999', note: 'Ele chega ao host, mas nenhum programa usa essa porta.' },
		{ from: 'right', message: 'ICMP: [port unreachable](/pt-br/protocols/icmp#code-port-unreachable)', note: 'Muitos firewalls descartam esta mensagem, então o cliente pode não ouvir nada.' }
	]}
/>
