<!-- source: d000061b8132 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Jon Postel publicou a RFC 792 em setembro de 1981, no mesmo mês do próprio [IPv4](/pt-br/protocols/ipv4). Os dois foram projetados juntos: o ICMP viaja dentro de pacotes IPv4 como se fosse um protocolo separado, mas a RFC o chama de parte integrante do IP, que toda implementação precisa incluir. <Cite rfc={792} page={1} />

O documento original definia 11 tipos de mensagem. <Cite rfc={792} page={20} /> A experiência encurtou a lista. O source quench, feito para frear um remetente durante um congestionamento, foi oficialmente descontinuado em 2012. <Cite rfc={6633} section="1" /> Um grupo de tipos sem uso veio em seguida, em 2013. <Cite rfc={6918} section="1" />
