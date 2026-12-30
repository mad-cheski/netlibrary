<!-- source: f00ee3107694 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Roteadores não encaminham broadcasts. Um **agente de retransmissão** (em inglês, *relay agent*), que normalmente é parte do roteador, passa as mensagens adiante.

<SequenceDiagram
	caption="O agente de retransmissão escreve o próprio endereço na mensagem, e o servidor responde a ele."
	cites={[{ rfc: 1542, section: '4' }, { rfc: 1542, section: '4.1.1' }, { rfc: 2131, section: '4.1' }]}
	left="Agente de retransmissão"
	right="Servidor DHCP distante"
	steps={[
		{ from: 'left', message: '[DISCOVER](#code-discover), agente de retransmissão 198.51.100.1', note: 'Ele recebeu o broadcast de um dispositivo e pôs o próprio endereço em [giaddr](#field-giaddr).' },
		{ from: 'right', message: '[OFFER](#code-offer): 198.51.100.20', note: 'O giaddr disse ao servidor em que rede o dispositivo está. O agente de retransmissão entrega a oferta.' }
	]}
/>
