<!-- source: 10dd02919f26 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Um dispositivo entra em uma rede e se configura sozinho, sem nenhum servidor.

<SequenceDiagram
	caption="Autoconfiguração de endereço sem estado (SLAAC). O dispositivo testa cada endereço antes de usá-lo."
	cites={[{ rfc: 4862, section: '4' }, { rfc: 4862, section: '5.4' }, { rfc: 4861, section: '6.3.7' }]}
	left="Dispositivo novo"
	right="Rede local"
	steps={[
		{ from: 'left', message: 'Alguém está usando fe80::10?', note: 'Uma [neighbor solicitation](/pt-br/protocols/icmpv6#code-neighbor-solicitation). Ninguém responde, então o dispositivo fica com este [endereço link-local](#code-link-local).' },
		{ from: 'left', message: '[Router solicitation](/pt-br/protocols/icmpv6#code-router-solicitation)', note: 'Enviada para ff02::2, o grupo de todos os roteadores.' },
		{ from: 'right', message: '[Router advertisement](/pt-br/protocols/icmpv6#code-router-advertisement): 2001:db8:0:1::/64', note: 'O roteador anuncia o prefixo desta rede.' },
		{ from: 'left', message: 'Alguém está usando 2001:db8:0:1::10?', note: 'O prefixo mais o identificador do próprio dispositivo. Ninguém responde, então o endereço está pronto.' }
	]}
/>
