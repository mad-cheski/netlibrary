<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### The neighbor cache

Each device remembers its neighbors in a table like the ARP cache. Every entry is in one of five states. <Cite rfc={4861} section="7.3.2" />

| State      | Meaning                                                                | Source                               |
| ---------- | ---------------------------------------------------------------------- | ------------------------------------ |
| INCOMPLETE | The question was sent and nobody has answered yet                      | <Cite rfc={4861} section="7.3.2" />  |
| REACHABLE  | The neighbor confirmed recently that it is there                       | <Cite rfc={4861} section="7.3.2" />  |
| STALE      | The confirmation is old. Nothing happens until there is a packet to send | <Cite rfc={4861} section="7.3.2" /> |
| DELAY      | A packet was sent. Waiting up to 5 seconds for a confirmation          | <Cite rfc={4861} section="7.3.3" />  |
| PROBE      | Asking the neighbor directly, up to 3 times                            | <Cite rfc={4861} section="7.3.3" />  |

An entry stays REACHABLE for about 30 seconds by default. <Cite rfc={4861} section="10" /> A program can confirm it as well: if TCP receives an acknowledgment, the neighbor must be working. <Cite rfc={4861} section="7.3.1" />

### Only from the same link

Neighbor Discovery messages are sent with a hop limit of 255, and receivers discard them if any other value arrives. Routers lower the hop limit, so a message from outside the link can never have it. <Cite rfc={4861} section="6.1" /> <Cite rfc={4861} section="7.1" />

This stops distant attackers, but not a device on the same link, which can still pretend to be a router or a neighbor. <Cite rfc={4861} section="11.1" />

### What a firewall must let through

Blocking all of ICMP is a common habit in IPv4. In IPv6 it breaks connections. These messages should always pass **through** a firewall, from one network to another: <Cite rfc={4890} section="4.3.1" />

| Message                                   | What breaks without it                          | Source                                |
| ----------------------------------------- | ----------------------------------------------- | ------------------------------------- |
| Packet too big                            | Large packets disappear, and connections stall  | <Cite rfc={4890} section="A.2" />   |
| Destination unreachable                   | Programs wait for a timeout instead of failing at once | <Cite rfc={4890} section="A.1" /> |
| Time exceeded, code 0                     | Routing loops are not reported, and traceroute fails | <Cite rfc={4890} section="A.3" /> |
| Parameter problem, codes 1 and 2          | The sender does not learn that a header is not supported | <Cite rfc={4890} section="A.4" /> |
| Echo request and reply                    | Connectivity cannot be tested                   | <Cite rfc={4890} section="A.5" />   |

A firewall that protects a device itself, such as the one on your computer, must also accept the messages of Neighbor Discovery (types 133 to 136) and of multicast groups (130 to 132 and 143). Without them, IPv6 does not work at all. <Cite rfc={4890} section="4.4.1" />

### When an error must not be sent

No ICMPv6 error is sent in response to: <Cite rfc={4443} section="2.4" />

- another ICMPv6 error, or a redirect
- a packet sent to a multicast address, with two exceptions, one of them “packet too big”
- a packet whose source address does not identify a single device

Every device must also limit how many errors it sends. An error includes as much of the original packet as fits in 1280 bytes. <Cite rfc={4443} section="2.4" />
