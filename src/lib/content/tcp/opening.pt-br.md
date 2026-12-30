<!-- source: e35a739934c9 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Três segmentos, conhecidos como **handshake de três vias**. As etiquetas de cada lado mostram o seu [estado](#table-connection-states) depois do passo. Escolha uma flag ou um estado para ler o que significa.

<SequenceDiagram
	caption="Cada lado anuncia o seu número inicial, e o outro o confirma pedindo o seguinte."
	cites={[{ rfc: 9293, section: '3.5' }]}
	left="Cliente"
	right="Servidor"
	steps={[
		{ from: 'left', message: '[SYN](#code-syn-alone), sequência 100', note: 'Quero me conectar. Os meus números começam em 100.', states: ['[SYN-SENT](#code-syn-sent)', '[SYN-RECEIVED](#code-syn-received)'] },
		{ from: 'right', message: '[SYN + ACK](#code-syn-and-ack), sequência 300, confirmação 101', note: 'Aceito. Os meus números começam em 300, e espero o seu byte 101.', states: ['[ESTABLISHED](#code-established)', '[SYN-RECEIVED](#code-syn-received)'] },
		{ from: 'left', message: '[ACK](#code-ack-alone), sequência 101, confirmação 301', note: 'Espero o seu byte 301. Agora os dados podem fluir.', states: ['[ESTABLISHED](#code-established)', '[ESTABLISHED](#code-established)'] }
	]}
/>

### Por que os números não começam em zero

O número inicial muda com o tempo e inclui um segredo, para que segmentos antigos não sejam confundidos com novos e alguém de fora não consiga adivinhá-lo. <Cite rfc={9293} section="3.4.1" />

### Quando a porta está fechada

<SequenceDiagram
	caption="Uma conexão recusada. Diferente do UDP, o TCP tem o seu próprio jeito de dizer não."
	cites={[{ rfc: 9293, section: '3.10.7.1' }, { rfc: 9293, section: '3.5.3' }]}
	left="Cliente"
	right="Host"
	steps={[
		{ from: 'left', message: '[SYN](#code-syn-alone) para a porta 9999', note: 'Nenhum programa escuta ali.', states: ['[SYN-SENT](#code-syn-sent)', 'CLOSED'] },
		{ from: 'right', message: '[RST + ACK](#code-rst-and-ack)', note: 'O programa vê “connection refused” (conexão recusada).', states: ['CLOSED', 'CLOSED'] }
	]}
/>
