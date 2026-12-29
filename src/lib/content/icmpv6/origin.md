<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

ICMPv6 was published in December 1995, together with the first specification of [IPv6](/protocols/ipv6). It was more than a copy of [ICMP](/protocols/icmp): it also took over IGMP, the protocol that manages multicast groups in IPv4. <Cite rfc={1885} />

New editions followed in December 1998 <Cite rfc={2463} /> and March 2006. The second of these, RFC 4443, is the current one. <Cite rfc={4443} />

**Neighbor Discovery** has a specification of its own, but it is built entirely out of ICMPv6 messages. It gathers in one protocol what IPv4 spreads over [ARP](/protocols/arp), ICMP router discovery and ICMP redirect. <Cite rfc={4861} section="3.1" />
