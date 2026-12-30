<!-- source: 084f1a91608a -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O remetente tem cinco segmentos de 1000 bytes. O segundo desaparece.

<SequenceDiagram
	caption="Retransmissão rápida (fast retransmit). Três confirmações repetidas dizem ao remetente o que falta antes que o temporizador dele acabe."
	cites={[{ rfc: 5681, section: '3.2' }, { rfc: 9293, section: '3.4' }]}
	left="Remetente"
	right="Destino"
	steps={[
		{ from: 'left', message: 'Bytes 101 a 1100', note: 'O primeiro segmento chega.' },
		{ from: 'right', message: 'ACK 1101', note: 'Tenho tudo antes de 1101.' },
		{ from: 'left', message: 'Bytes 1101 a 2100', note: 'Perdido no caminho.', stopped: true },
		{ from: 'left', message: 'Bytes 2101 a 5100, em três segmentos', note: 'Eles chegam. Quem recebe os guarda, mas há um buraco antes deles.' },
		{ from: 'right', message: 'ACK 1101, três vezes', note: 'Uma para cada segmento que chegou: ainda estou esperando pelo 1101.' },
		{ from: 'left', message: 'Bytes 1101 a 2100 de novo', note: 'O buraco foi preenchido.' },
		{ from: 'right', message: 'ACK 5101', note: 'Uma única confirmação confirma tudo de uma vez.' }
	]}
/>

Se poucos segmentos vêm depois do perdido, não há confirmações repetidas suficientes. O remetente então espera pelo seu temporizador.

### Quanto esperar antes de enviar de novo

O remetente mede quanto tempo as confirmações levam e calcula o tempo limite, ou **RTO**, a partir da média e da variação. <Cite rfc={6298} section="2" /> <Cite rfc={6298} section="5" />

| Regra | Valor |
| ------------------------------------------- | -------------------- |
| Antes da primeira medição | 1 segundo |
| Depois | Média + 4 × variação |
| Mínimo recomendado | 1 segundo |
| Cada vez que o temporizador acaba | Dobra |
