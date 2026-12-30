<!-- source: 894163b380dc -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Cada direção é fechada separadamente, então há dois FINs.

<SequenceDiagram
	caption="Um fechamento normal. Aqui o cliente termina primeiro, mas o servidor também poderia."
	cites={[{ rfc: 9293, section: '3.6' }]}
	left="Cliente"
	right="Servidor"
	steps={[
		{ from: 'left', message: '[FIN + ACK](#code-fin-and-ack), sequência 100, confirmação 300', note: 'Não tenho mais nada para enviar.', states: ['[FIN-WAIT-1](#code-fin-wait-1)', '[CLOSE-WAIT](#code-close-wait)'] },
		{ from: 'right', message: 'ACK 101', note: 'Entendido. O servidor ainda pode enviar dados.', states: ['[FIN-WAIT-2](#code-fin-wait-2)', '[CLOSE-WAIT](#code-close-wait)'] },
		{ from: 'right', message: '[FIN + ACK](#code-fin-and-ack), sequência 300, confirmação 101', note: 'Agora o servidor também terminou.', states: ['[TIME-WAIT](#code-time-wait)', '[LAST-ACK](#code-last-ack)'] },
		{ from: 'left', message: 'ACK 301', note: 'O servidor esquece a conexão. O cliente espera, para o caso de este ACK se perder e o FIN vir de novo.', states: ['[TIME-WAIT](#code-time-wait)', 'CLOSED'] }
	]}
/>

### Por que existe o TIME-WAIT

O lado que fecha primeiro guarda a conexão por duas vezes o **tempo máximo de vida de um segmento**, que a RFC define como 2 minutos. <Cite rfc={9293} section="3.4.2" /> Há dois motivos: o seu último ACK pode se perder, e segmentos atrasados não podem ir parar em uma conexão nova entre as mesmas portas.
