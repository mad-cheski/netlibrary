<!-- source: 0a3795aef6d2 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O roteador que um dispositivo usa nem sempre é o melhor para todos os destinos. Quando ele conhece um melhor no mesmo enlace, avisa.

<SequenceDiagram
	caption="Um redirect. O primeiro pacote ainda é entregue."
	cites={[{ rfc: 4861, section: '8' }, { rfc: 4861, section: '4.5' }]}
	left="Host"
	right="Roteador 1"
	steps={[
		{ from: 'left', message: 'Pacote para 2001:db8:0:2::7', note: 'O roteador 1 o encaminha pelo roteador 2, no mesmo enlace do host.' },
		{ from: 'right', message: '[Redirect](#code-redirect): use o roteador 2', note: 'O host envia os próximos pacotes para este destino direto ao roteador 2.' }
	]}
/>
