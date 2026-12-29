<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

[Ethernet](/protocols/ethernet) delivers only within one local network. IPv4 goes further: it gives every host an address that is meaningful across networks, and lets **routers** pass a packet along until it reaches the right one. <Cite rfc={791} section="1.4" />

Each packet, or **datagram**, is handled on its own. There is no connection and no memory of earlier packets, so two packets with the same destination may take different paths. <Cite rfc={791} section="1.4" />

IPv4 also makes no promise of delivery. Packets can be lost, and the protocol does not confirm arrival, resend or control the flow. It checks its own header for errors, but not the data. When something fails, it may send a report through [ICMP](/protocols/icmp). Protocols that need reliability, such as [TCP](/protocols/tcp), add it on top. <Cite rfc={791} section="1.2" /> <Cite rfc={791} section="1.4" />
