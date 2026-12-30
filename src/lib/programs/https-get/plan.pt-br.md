<!-- source: ccfdc292eacb -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


O TLS fica entre o TCP e o HTTP. Com o canal aberto, o programa escreve o mesmo texto de antes. A criptografia precisa de uma biblioteca, e em C isso significa muita preparação. O Node.js já vem com uma, então este programa é em JavaScript.

<SequenceDiagram
	caption="O handshake do TLS vem entre a conexão TCP e o pedido."
	cites={[{ rfc: 9846, section: '2' }, { rfc: 9112, section: '2.1' }]}
	left="O seu programa"
	right="Servidor web"
	steps={[
		{ from: 'left', message: 'ClientHello', note: 'O nome do site, metade da [troca de chaves](/pt-br/protocols/tls#secret) e as opções que aceitamos.' },
		{ from: 'right', message: 'ServerHello, certificado, Finished', note: 'A outra metade e o [certificado](/pt-br/protocols/tls#certificate), já criptografado.' },
		{ from: 'left', message: 'Finished', note: 'O certificado está certo, então o canal está aberto: secureConnect.' },
		{ from: 'left', message: 'GET / HTTP/1.1', note: 'O mesmo pedido que sem TLS. Na rede, parecem bytes aleatórios.' },
		{ from: 'right', message: 'HTTP/1.1 200 OK', note: 'A resposta, também criptografada.' }
	]}
/>
