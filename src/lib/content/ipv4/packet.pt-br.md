<!-- source: e99727effd08 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um pacote IPv4 é o conteúdo de um quadro Ethernet, e leva a mensagem de outro protocolo como o seu próprio conteúdo. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um segmento TCP em um pacote IPv4 em um quadro Ethernet. ICMP e UDP ocupariam o mesmo lugar do TCP."
	cites={[{ rfc: 791, section: '3.1' }, { rfc: 894, page: 1 }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x0800](/pt-br/protocols/ethernet#code-ipv4) diz: o conteúdo é um pacote IPv4.' },
		{ name: 'Cabeçalho IPv4', layer: 'internet', header: 20, next: 'O [protocolo](#field-protocol) 6 diz: o conteúdo é um segmento [TCP](/pt-br/protocols/tcp). 1 seria [ICMP](/pt-br/protocols/icmp), e 17 seria [UDP](/pt-br/protocols/udp).' },
		{ name: 'Cabeçalho TCP', layer: 'transport', header: 20 }
	]}
	data={{ label: 'Dados', size: 1460 }}
/>

### Limites de tamanho

| Limite | Valor | Fonte |
| ------------------------------------ | ------------- | ----------------------------------------------- |
| Maior pacote possível | 65.535 bytes | <Cite rfc={791} section="3.1" /> |
| Menor tamanho que todo host precisa aceitar | 576 bytes | <Cite rfc={1122} section="3.3.2" page={56} /> |
| Maior pacote na Ethernet | 1500 bytes | <Cite rfc={894} page={1} /> |
| Tempo de espera por fragmentos que faltam | 60 a 120 s | <Cite rfc={1122} section="3.3.2" page={57} /> |
