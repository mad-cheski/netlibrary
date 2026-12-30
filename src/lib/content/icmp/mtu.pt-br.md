<!-- source: 624b723e1f5f -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Um host envia pacotes com a [flag DF](/pt-br/protocols/ipv4#code-df-don-t-fragment) ligada e diminui o tamanho deles sempre que um roteador avisa que são grandes demais.

<SequenceDiagram
	caption="Descoberta da MTU do caminho em um enlace que leva no máximo 1400 bytes."
	cites={[{ rfc: 1191, section: '3' }, { rfc: 1191, section: '4' }]}
	left="Host"
	right="Caminho até o destino"
	steps={[
		{ from: 'left', message: 'Pacote de 1500 bytes, com DF', note: 'O próximo enlace só leva 1400 bytes, e o roteador não pode fragmentar.', stopped: true },
		{ from: 'right', message: 'Destination unreachable, código 4', note: '[Tipo 3](#code-destination-unreachable), [código 4](#code-fragmentation-needed-and-df-set). A mensagem dá a MTU do próximo enlace: 1400.' },
		{ from: 'left', message: 'Pacote de 1400 bytes, com DF', note: 'Ele cabe, então chega inteiro.' }
	]}
/>
