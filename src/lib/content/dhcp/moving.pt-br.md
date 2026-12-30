<!-- source: a09db2b49ee2 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Um notebook se lembra do endereço que tinha em casa e pede o mesmo no escritório.

<SequenceDiagram
	caption="O endereço não pertence a esta rede, então o servidor recusa."
	cites={[{ rfc: 2131, section: '3.2' }, { rfc: 2131, section: '4.3.2' }]}
	left="Notebook"
	right="Servidor do escritório"
	steps={[
		{ from: 'left', message: '[REQUEST](#code-request): posso usar 192.0.2.10 de novo?', note: 'Ele pula as duas primeiras mensagens, porque se lembra de um endereço.', states: ['[REBOOTING](#code-rebooting)'] },
		{ from: 'right', message: '[NAK](#code-nak): não', note: 'O endereço está errado para esta rede. O notebook começa de novo com DISCOVER.', states: ['[INIT](#code-init)'] }
	]}
/>
