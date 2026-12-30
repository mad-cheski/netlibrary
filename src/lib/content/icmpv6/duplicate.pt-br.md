<!-- source: c628a8bacafb -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Antes de usar um endereço, um dispositivo pergunta se alguém já o tem. Desta vez, alguém tem.

<SequenceDiagram
	caption="Detecção de endereço duplicado. A pergunta veio de ::, então a resposta não pode ser devolvida e vai para todos."
	cites={[{ rfc: 4862, section: '5.4' }, { rfc: 4861, section: '7.2.4' }]}
	left="Dispositivo novo"
	right="Dono atual"
	steps={[
		{ from: 'left', message: 'Alguém está usando 2001:db8:0:1::10?', note: 'Uma [neighbor solicitation](#code-neighbor-solicitation), enviada de :: porque o endereço não está confirmado.' },
		{ from: 'right', message: 'Sim, eu estou', note: 'Um [neighbor advertisement](#code-neighbor-advertisement) para ff02::1, o grupo de todos os dispositivos. O dispositivo novo não pode usar o endereço.' }
	]}
/>
