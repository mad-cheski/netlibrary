<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Jon Postel published RFC 792 in September 1981, the same month as [IPv4](/protocols/ipv4) itself. The two were designed together: ICMP travels inside IPv4 packets as if it were a separate protocol, but the RFC calls it an integral part of IP that every implementation must include. <Cite rfc={792} page={1} />

The original document defined 11 message types. <Cite rfc={792} page={20} /> Experience trimmed the list. Source quench, meant to slow down a sender during congestion, was formally deprecated in 2012. <Cite rfc={6633} section="1" /> A group of unused types followed in 2013. <Cite rfc={6918} section="1" />
