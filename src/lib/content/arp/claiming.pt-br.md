<!-- source: 367460bee669 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Um host quer usar 192.0.2.10 e primeiro precisa ter certeza de que o endereço está livre.

<SequenceDiagram
	caption="Sondar se um endereço está livre e depois anunciá-lo."
	cites={[{ rfc: 5227, section: '2.1' }, { rfc: 5227, section: '2.3' }]}
	left="Host novo"
	right="Rede local"
	steps={[
		{ from: 'left', message: '[Sondagem](#code-arp-probe): quem tem 192.0.2.10?', note: 'Enviada 3 vezes. O IP do remetente é 0.0.0.0, para que ninguém guarde um endereço que ainda não foi confirmado.' },
		{ from: 'left', message: '[Anúncio](#code-arp-announcement): 192.0.2.10 é meu', note: 'Ninguém reclamou. Enviado duas vezes, para que os outros hosts troquem qualquer entrada velha.' }
	]}
/>

### Quanto tempo esperar

Antes de usar um endereço, o host envia 3 sondagens, com 1 a 2 segundos entre elas. Se ninguém disser que o endereço é seu, o host envia 2 anúncios, com 2 segundos entre eles. <Cite rfc={5227} section="1.1" />
