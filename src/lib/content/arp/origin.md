<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

David C. Plummer published ARP in November 1982, as RFC 826. 10 Mbit/s Ethernet was spreading, and it allowed many protocols to share one cable. Each protocol had its own addresses, and none of them matched Ethernet’s 48 bits: IP used 32, CHAOS used 16 and Xerox PUP used 8. <Cite rfc={826} />

Plummer rejected the idea of having every machine announce its address periodically. On a network of 100 workstations that would mean constant traffic, mostly filling tables with entries nobody needs. ARP asks only when an answer is needed. <Cite rfc={826} />

In April 1984, the standard for IPv4 over Ethernet strongly recommended ARP for finding addresses. <Cite rfc={894} page={2} /> Later documents added rules around it, such as how to detect two hosts using the same address, without changing the packet format. <Cite rfc={5227} section="1.2" />
