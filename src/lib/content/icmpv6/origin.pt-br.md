<!-- source: 13ad4c0b9bca -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

O ICMPv6 foi publicado em dezembro de 1995, junto com a primeira especificação do [IPv6](/pt-br/protocols/ipv6). Ele foi mais do que uma cópia do [ICMP](/pt-br/protocols/icmp): também assumiu o lugar do IGMP, o protocolo que administra grupos multicast no IPv4. <Cite rfc={1885} />

Novas edições vieram em dezembro de 1998 <Cite rfc={2463} /> e março de 2006. A segunda delas, a RFC 4443, é a atual. <Cite rfc={4443} />

O **Neighbor Discovery** tem uma especificação própria, mas é todo construído com mensagens ICMPv6. Ele reúne em um só protocolo o que o IPv4 espalha entre o [ARP](/pt-br/protocols/arp), a descoberta de roteadores do ICMP e o redirect do ICMP. <Cite rfc={4861} section="3.1" />
