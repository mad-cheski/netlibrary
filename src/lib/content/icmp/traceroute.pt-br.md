<!-- source: 2df6c49daba3 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O traceroute descobre os roteadores de um caminho fazendo pacotes expirarem de propósito. Esta versão usa echo requests. Outras enviam pacotes UDP.

<SequenceDiagram
	caption="Cada pacote chega um salto mais longe que o anterior."
	cites={[{ rfc: 1812, section: '5.3.1' }, { rfc: 792, page: 6 }]}
	left="Host"
	right="Caminho até o destino"
	steps={[
		{ from: 'left', message: 'Echo request, TTL 1', note: 'O roteador 1 baixa o [TTL](/pt-br/protocols/ipv4#field-ttl) para 0 e descarta o pacote.', stopped: true },
		{ from: 'right', message: 'Time exceeded, do roteador 1', note: '[Tipo 11](#code-time-exceeded). O endereço de origem revela o primeiro roteador.' },
		{ from: 'left', message: 'Echo request, TTL 2', note: 'O roteador 1 encaminha. O roteador 2 descarta.', stopped: true },
		{ from: 'right', message: 'Time exceeded, do roteador 2', note: '[Tipo 11](#code-time-exceeded) de novo. O segundo roteador foi revelado.' },
		{ from: 'left', message: 'Echo request, TTL 3', note: 'Este chega ao destino.' },
		{ from: 'right', message: 'Echo reply, do destino', note: '[Tipo 0](#code-echo-reply). O caminho está completo.' }
	]}
/>
