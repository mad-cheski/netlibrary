<!-- source: fb9a3d3f0656 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import NestingDiagram from '#lib/components/NestingDiagram.svelte';
</script>

Um erro tem um pacote dentro do pacote: o conteúdo do ICMP é o começo do pacote que falhou. Este relata um datagrama UDP que foi enviado a uma porta fechada.

<NestingDiagram
	caption="O cabeçalho original e os primeiros 8 bytes dos dados são o mínimo. Muitos dispositivos devolvem mais."
	cites={[{ rfc: 792, page: 4 }, { rfc: 1122, section: '3.2.2', page: 38 }, { rfc: 1812, section: '4.3.2.3' }]}
	rows={[
		{ name: 'Cabeçalho IPv4 novo', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 1 diz: o conteúdo é uma mensagem ICMP. Este cabeçalho vai do dispositivo que encontrou o problema até o remetente.' },
		{ name: 'Cabeçalho ICMP', layer: 'internet', header: 8, next: 'O [tipo 3](#code-destination-unreachable), [código 3](#code-port-unreachable) diz: a porta está fechada, e o conteúdo é o pacote que falhou.' },
		{ name: 'Cabeçalho IPv4 original', layer: 'internet', header: 20, next: 'O [protocolo](/pt-br/protocols/ipv4#field-protocol) 17 diz: ele levava UDP. Os 8 bytes seguintes são o [cabeçalho UDP](/pt-br/protocols/udp#header), e as portas dizem ao remetente para qual programa é o erro.' }
	]}
	data={{ label: 'Começo dos dados', size: 8 }}
/>

### Quando um erro não pode ser enviado

Um erro sobre um erro poderia ir e voltar para sempre, e um erro sobre um broadcast poderia fazer todos os hosts de uma rede responderem ao mesmo tempo. Por isso, nenhum erro ICMP é enviado em resposta a: <Cite rfc={1122} section="3.2.2" page={39} />

- outro erro ICMP
- um pacote enviado a um endereço de broadcast ou multicast
- um fragmento que não seja o primeiro
- um pacote cujo endereço de origem não identifica um único host

Os roteadores seguem os mesmos limites.
