<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### What a firewall must let through

Blocking all of ICMP is a common habit in IPv4. In IPv6 it breaks connections. These messages should always pass **through** a firewall, from one network to another: <Cite rfc={4890} section="4.3.1" />

| Message                                   | What breaks without it |
| ----------------------------------------- | ----------------------------------------------- |
| Packet too big                            | Large packets disappear, and connections stall |
| Destination unreachable                   | Programs wait for a timeout instead of failing at once |
| Time exceeded, code 0                     | Routing loops are not reported, and traceroute fails |
| Parameter problem, codes 1 and 2          | The sender does not learn that a header is not supported |
| Echo request and reply                    | Connectivity cannot be tested |

A firewall that protects a device itself, such as the one on your computer, must also accept the messages of Neighbor Discovery (types 133 to 136) and of multicast groups (130 to 132 and 143). Without them, IPv6 does not work at all. <Cite rfc={4890} section="4.4.1" />

### When an error must not be sent

No ICMPv6 error is sent in response to: <Cite rfc={4443} section="2.4" />

- another ICMPv6 error, or a redirect
- a packet sent to a multicast address, with two exceptions, one of them “packet too big”
- a packet whose source address does not identify a single device

Every device must also limit how many errors it sends. An error includes as much of the original packet as fits in 1280 bytes. <Cite rfc={4443} section="2.4" />
