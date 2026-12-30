<!-- source: c74a979ac6c7 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Aqui a Ethernet é a camada mais externa. Ela põe um cabeçalho na frente de um pacote IPv4 e uma verificação no fim, e trata tudo o que está no meio como simples dados. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um quadro cheio que leva IPv4. FCS é a [sequência de verificação do quadro](#field-fcs). As larguras estão fora de escala."
	cites={[{ rfc: 894, page: 1 }, { rfc: 1042, page: 7 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 6 diz: o conteúdo é um segmento TCP.' }
	]}
	data={{ label: 'Conteúdo do IPv4', size: 1480 }}
/>

### Quanto cabe

Um quadro Ethernet leva um pacote IP de no máximo 1500 bytes. Esse limite se chama **MTU**, ou unidade máxima de transmissão. O conteúdo também tem um mínimo de 46 bytes, e pacotes mais curtos são completados com zeros. <Cite rfc={894} page={1} />
