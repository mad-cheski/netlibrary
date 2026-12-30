<!-- source: ee2624fa19e9 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Um roteador nunca divide um pacote IPv6. Ele descarta o pacote e informa o tamanho que cabe.

<SequenceDiagram
	caption="Descoberta da MTU do caminho em um enlace que leva no máximo 1400 bytes."
	cites={[{ rfc: 8201, section: '3' }, { rfc: 4443, section: '3.2' }]}
	left="Host"
	right="Caminho até o destino"
	steps={[
		{ from: 'left', message: 'Pacote de 1500 bytes', note: 'O próximo enlace só leva 1400 bytes.', stopped: true },
		{ from: 'right', message: 'Packet too big, MTU 1400', note: 'Uma mensagem ICMPv6, [tipo 2](/pt-br/protocols/icmpv6#code-packet-too-big), do roteador.' },
		{ from: 'left', message: 'Pacote de 1400 bytes', note: 'Ele cabe, então chega inteiro.' }
	]}
/>

### O cabeçalho de fragmento

Se o remetente não consegue diminuir os seus pacotes, ele mesmo os divide. Ele acrescenta um cabeçalho de fragmento de 8 bytes a cada pedaço. Esse cabeçalho vem depois do cabeçalho IPv6 e de qualquer cabeçalho que os roteadores precisem ler. Ele tem os campos que o IPv4 mantém em todo pacote: um offset do fragmento em unidades de 8 bytes, uma flag “mais fragmentos” e uma identificação, que cresce de 16 para 32 bits.
