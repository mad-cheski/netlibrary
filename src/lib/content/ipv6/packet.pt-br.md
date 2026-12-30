<!-- source: eae9ffe50e6e -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um pacote IPv6 é o conteúdo de um quadro Ethernet, igual a um pacote IPv4, mas com outro EtherType. Cada linha abre o conteúdo da linha de cima.

<NestingDiagram
	caption="Um segmento TCP em um pacote IPv6. O cabeçalho maior deixa 20 bytes a menos para dados do que no IPv4."
	cites={[{ rfc: 8200, section: '3' }, { rfc: 2464, section: '3' }]}
	rows={[
		{ name: 'Cabeçalho Ethernet', layer: 'link', header: 14, trailer: 4, next: 'O EtherType [0x86DD](/pt-br/protocols/ethernet#code-ipv6) diz: o conteúdo é um pacote IPv6.' },
		{ name: 'Cabeçalho IPv6', layer: 'internet', header: 40, next: 'O [próximo cabeçalho](#field-next-header) [6](#code-tcp) diz: o conteúdo é um segmento TCP.' },
		{ name: 'Cabeçalho TCP', layer: 'transport', header: 20 }
	]}
	data={{ label: 'Dados', size: 1440 }}
/>

### Limites de tamanho

| Limite | Valor | Fonte |
| -------------------------------------------- | ------------ | ----------------------------------- |
| Menor MTU que um enlace pode ter | 1280 bytes | <Cite rfc={8200} section="5" /> |
| Maior pacote na Ethernet, por padrão | 1500 bytes | <Cite rfc={2464} section="2" /> |
| Maior conteúdo que o campo de tamanho consegue indicar | 65.535 bytes | <Cite rfc={8200} section="3" /> |
| Maior pacote remontado que um host precisa aceitar | 1500 bytes | <Cite rfc={8200} section="5" /> |
| Tempo de espera por fragmentos que faltam | 60 s | <Cite rfc={8200} section="4.5" /> |
