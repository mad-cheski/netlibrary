<!-- source: 66f9f0d04c73 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


A maioria dos programas chama `getaddrinfo()` e nunca vê o DNS. Este fala com ele diretamente: uma mensagem sai, uma volta, e não há conexão para abrir nem fechar.

<SequenceDiagram
	caption="Uma busca em que a primeira pergunta se perde."
	cites={[{ rfc: 1035, section: '4.2.1' }, { rfc: 5452, section: '9.1' }]}
	left="O seu programa"
	right="Servidor DNS"
	steps={[
		{ from: 'left', message: 'www.example.com, tipo A?', note: 'send(). O datagrama se perde, e ninguém nos avisa.', stopped: true },
		{ from: 'left', message: 'A mesma pergunta', note: 'Dois segundos depois, recv() desiste, e o programa tenta de novo.' },
		{ from: 'right', message: '192.0.2.80', note: 'A resposta tem o mesmo ID e repete a pergunta.' }
	]}
/>
