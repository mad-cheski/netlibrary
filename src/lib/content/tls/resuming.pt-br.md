<!-- source: 1ded2346e532 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Depois da primeira conexão, o servidor pode dar um ticket ao navegador. Com ele, o próximo handshake não precisa de certificado.

<SequenceDiagram
	caption="Os dados antecipados (early data) economizam mais uma ida e volta, mas um atacante pode copiá-los e enviá-los de novo. Só são seguros para pedidos que podem ser repetidos."
	cites={[{ rfc: 9846, section: '2.2' }, { rfc: 9846, section: '2.3' }, { rfc: 9846, section: '8' }]}
	left="Navegador"
	right="Servidor"
	steps={[
		{ from: 'right', message: '[NewSessionTicket](#code-newsessionticket)', note: 'No fim do primeiro handshake, ou depois. Vale por 7 dias no máximo.' },
		{ from: 'left', message: '[ClientHello](#code-clienthello) com o [ticket](#code-pre-shared-key)', note: 'Algum tempo depois. Já pode incluir um pedido, como [dados antecipados](#code-early-data).' },
		{ from: 'right', message: '[ServerHello](#code-serverhello), [Finished](#code-finished)', note: 'O ticket bastou para os dois se reconhecerem.' }
	]}
/>
