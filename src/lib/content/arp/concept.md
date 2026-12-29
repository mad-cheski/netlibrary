<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

A host knows the IPv4 address it wants to reach, but [Ethernet](/protocols/ethernet) delivers only to MAC addresses. ARP connects the two: it asks the local network who owns an IPv4 address, and the owner answers with its MAC address. <Cite rfc={826} />

The question is a broadcast, because the sender does not yet know whom to ask. The answer goes straight back to the device that asked. Both sides keep what they learned in a table, the **ARP cache**, so the next packet can leave immediately. <Cite rfc={826} />

ARP works only within one local network. When the destination is on another network, the host uses ARP to find the MAC address of its router and sends the frame there. <Cite rfc={826} />
