<!-- source: ef147c36cc79 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Diferente de uma entrada do ARP, uma entrada de vizinho passa por estados, e o dispositivo só confere uma entrada antiga quando precisa dela.

<SequenceDiagram
	caption="Um vizinho que volta a responder depois de um período em silêncio. A etiqueta mostra o estado da entrada no cache do host."
	cites={[{ rfc: 4861, section: '7.3.2' }, { rfc: 4861, section: '7.3.3' }, { rfc: 4861, section: '10' }]}
	left="Host"
	right="Vizinho"
	stateLabel="A entrada do cache está agora no estado"
	steps={[
		{ from: 'left', message: 'Pacote IPv6', note: 'A entrada estava velha. O host a usa mesmo assim e espera 5 segundos por um sinal de vida.', states: ['DELAY'] },
		{ from: 'left', message: '[Neighbor solicitation](#code-neighbor-solicitation), enviada só ao vizinho', note: 'Não veio nenhum sinal. O host pergunta até 3 vezes, com 1 segundo entre elas.', states: ['PROBE'] },
		{ from: 'right', message: '[Neighbor advertisement](#code-neighbor-advertisement), [solicitado](#code-s-solicited)', note: 'O vizinho está lá. Sem uma resposta, o host apagaria a entrada.', states: ['REACHABLE'] }
	]}
/>

### O cache de vizinhos

Cada dispositivo se lembra dos seus vizinhos em uma tabela parecida com o cache ARP. Cada entrada está em um de cinco estados. <Cite rfc={4861} section="7.3.2" />

| Estado | Significado |
| ---------- | ---------------------------------------------------------------------- |
| INCOMPLETE | A pergunta foi enviada e ninguém respondeu ainda |
| REACHABLE | O vizinho confirmou há pouco que está lá |
| STALE | A confirmação é antiga. Nada acontece até haver um pacote para enviar |
| DELAY | Um pacote foi enviado. Espera até 5 segundos por uma confirmação |
| PROBE | Pergunta diretamente ao vizinho, até 3 vezes |

Por padrão, uma entrada fica REACHABLE por cerca de 30 segundos. <Cite rfc={4861} section="10" /> Um programa também pode confirmá-la: se o TCP recebe uma confirmação, o vizinho só pode estar funcionando.
