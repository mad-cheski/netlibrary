<!-- source: 9289aee6f778 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

A Ethernet chegou aos padrões da internet em duas versões. A primeira, conhecida como Ethernet Experimental, funcionava a 3 Mbit/s e usava endereços de 8 bits. <Cite rfc={895} page={1} />

A versão que durou funcionava a 10 Mbit/s com endereços de 48 bits. Digital, Intel e Xerox publicaram a especificação em setembro de 1980, e por isso este formato também é chamado de DIX ou Ethernet II. <Cite rfc={894} page={3} /> Em abril de 1984, a RFC 894 definiu como colocar pacotes IP dentro dele.

Depois o IEEE padronizou a sua própria variante, a 802.3, que pôs um tamanho onde a Ethernet II tinha um tipo. Em fevereiro de 1988, a RFC 1042 descreveu como levar IP nesse formato. <Cite rfc={1042} page={1} /> Em 1989, os requisitos para hosts resolveram a questão: todo host na Ethernet precisa suportar o formato da RFC 894, e enviar o outro é opcional. <Cite rfc={1122} section="2.3.3" page={24} />
