<!-- source: 623f81df0257 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


Um navegador esconde uma conversa simples: você abre uma conexão, envia algumas linhas de texto, e volta texto. Este programa faz o mesmo em cerca de 100 linhas, sem biblioteca.

<SequenceDiagram
	caption="Cada passo do programa, e o que ele põe na rede."
	cites={[{ rfc: 9293, section: '3.5' }, { rfc: 9112, section: '2.1' }, { rfc: 9112, section: '9.6' }]}
	left="O seu programa"
	right="Servidor web"
	steps={[
		{ from: 'left', message: 'SYN', note: 'connect() começa o [handshake do TCP](/pt-br/protocols/tcp#opening).' },
		{ from: 'right', message: 'SYN ACK', note: 'O servidor aceita. O sistema confirma, e connect() retorna.' },
		{ from: 'left', message: 'GET /hello.txt HTTP/1.1', note: 'send() entrega o [pedido](/pt-br/protocols/http#messages).' },
		{ from: 'right', message: 'HTTP/1.1 200 OK', note: 'Os cabeçalhos e a página chegam, em um ou muitos pedaços. recv() devolve cada um.' },
		{ from: 'right', message: 'FIN', note: 'O servidor enviou tudo e fecha. recv() devolve zero.' }
	]}
/>

Antes do primeiro pacote para o servidor, o sistema também pergunta o endereço dele ao [DNS](/pt-br/protocols/dns).
