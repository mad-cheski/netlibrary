<!-- source: f85b9df1dc10 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Para criptografar, os dois lados precisam da mesma chave. Mas como combinar uma se todos podem escutar? Cada lado inventa um número secreto, o transforma em um número público e só envia esse.

<SequenceDiagram
	caption="Conhecida como troca de Diffie-Hellman. Os números públicos viajam na extensão [key share](#code-key-share)."
	cites={[{ rfc: 9846, section: '4.3.8' }, { rfc: 9846, section: '7.4.2' }]}
	left="Navegador"
	right="Servidor"
	stateLabel={['Navegador, em segredo:', 'Servidor, em segredo:']}
	steps={[
		{ from: 'left', message: 'O meu número público é A', note: 'Todos podem ver A.', states: ['segredo a', 'segredo b'] },
		{ from: 'right', message: 'O meu número público é B', note: 'Todos podem ver B.', states: ['a e B formam a chave', 'b e A formam a chave'] }
	]}
/>

Cada lado combina o seu próprio segredo com o número público do outro, e **os dois chegam à mesma chave.** Alguém que só viu A e B não consegue calculá-la. Os números são novos em cada conexão, então roubar mais tarde a chave privada do servidor não revela conversas antigas.
