<!-- source: bdf08f66a0ce -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="Uma resposta longa passa do UDP para o TCP."
	cites={[{ rfc: 1035, section: '4.2.1' }, { rfc: 1035, section: '4.2.2' }, { rfc: 7766, section: '5' }]}
	left="Cliente"
	right="Servidor"
	steps={[
		{ from: 'left', message: 'Pergunta por UDP', note: 'A maioria das buscas não precisa de mais nada.' },
		{ from: 'right', message: 'Resposta com [TC](#code-tc-truncated) ligado', note: 'Cortada: a resposta inteira não cabe em um datagrama.' },
		{ from: 'left', message: 'A mesma pergunta por TCP', note: 'Também para a [porta 53](#code-dns-over-tcp).' },
		{ from: 'right', message: 'A resposta completa', note: 'O TCP permite até 65.535 bytes. Dois bytes extras na frente dão o tamanho da mensagem.' }
	]}
/>

### Mensagens maiores com EDNS

O limite de 512 bytes ficou pequeno demais. Com o **EDNS**, o cliente acrescenta um registro especial que diz quantos bytes consegue receber por UDP. O tamanho não deve ser tão grande que o pacote seja dividido em fragmentos, porque eles se perdem com frequência. <Cite rfc={6891} section="6.2.3" />
