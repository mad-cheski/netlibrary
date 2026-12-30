<!-- source: ea8013258670 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


Todo servidor faz as mesmas três coisas: reserva uma porta, espera, e atende quem chega. Este só repete o que ouve, então você vê a conexão em si, sem um protocolo por cima.

<SequenceDiagram
	caption="Um cliente que envia uma linha."
	cites={[{ rfc: 9293, section: '3.5' }, { rfc: 9293, section: '3.6' }]}
	left="echo_client"
	right="echo_server"
	steps={[
		{ from: 'left', message: 'SYN', note: 'connect(). O servidor está esperando desde o listen().' },
		{ from: 'right', message: 'SYN ACK', note: 'O sistema do servidor responde sozinho. Depois, accept() entrega a conexão nova ao programa.' },
		{ from: 'left', message: '“hello”', note: 'Seis bytes: cinco letras e o fim da linha.' },
		{ from: 'right', message: '“hello”', note: 'O servidor devolve o que leu.' },
		{ from: 'left', message: 'FIN', note: 'Você fecha a entrada, e o cliente chama close(). O servidor espera pelo próximo cliente.' }
	]}
/>
