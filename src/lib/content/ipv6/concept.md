<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

IPv6 is the successor of [IPv4](/protocols/ipv4), and the basic idea is the same: every packet carries a source and a destination address, and routers pass it along until it arrives. <Cite rfc={8200} section="1" />

The visible change is the address. It grows from 32 to 128 bits, enough for every device to have its own. The rest of the design changed as well, mostly to give routers less work:

| Topic                         | IPv4                    | IPv6                        | Source                                 |
| ----------------------------- | ----------------------- | --------------------------- | -------------------------------------- |
| Header size                   | 20 to 60 bytes          | Always 40 bytes             | <Cite rfc={8200} section="3" />        |
| Extras                        | Options in the header   | Separate extension headers  | <Cite rfc={8200} section="4" />        |
| Who may split a packet        | Sender and routers      | Only the sender             | <Cite rfc={8200} section="4.5" />      |
| Header checksum               | Updated by every router | None                        | <Cite rfc={8200} section="8.1" />      |
| Reaching everyone on the link | Broadcast               | Multicast                   | <Cite rfc={4291} section="2" />        |
| Finding a MAC address         | [ARP](/protocols/arp)   | [Neighbor Discovery](/protocols/icmpv6) | <Cite rfc={4861} section="3.1" />      |

An interface normally has **several addresses** at once. One is always link-local, starting with fe80, and works only on that link. Others reach further. <Cite rfc={4291} section="2.1" />

A device can also **configure itself**. It listens for the network prefix that the router announces and adds an identifier of its own. <Cite rfc={4862} section="4" />

IPv4 and IPv6 are different protocols, and one cannot read the packets of the other. On Ethernet they even have different EtherTypes: IPv6 uses 0x86DD. <Cite rfc={2464} section="3" />
