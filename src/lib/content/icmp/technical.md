<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### When an error must not be sent

An error about an error could go back and forth forever, and an error about a broadcast could make every host on a network answer at once. For that reason, no ICMP error is sent in response to: <Cite rfc={1122} section="3.2.2" page={39} />

- another ICMP error
- a packet sent to a broadcast or multicast address
- a fragment other than the first
- a packet whose source address does not identify a single host

Routers follow the same limits. <Cite rfc={1812} section="4.3.2.7" />

### Fields that depend on the type

The first 4 bytes are always type, code and checksum. The next 4 change with the message.

| Message                            | Bytes 5 to 8                         | Source                           |
| ---------------------------------- | ------------------------------------ | -------------------------------- |
| Echo request and reply             | Identifier and sequence number       | <Cite rfc={792} page={14} />     |
| Destination unreachable, code 4    | 2 bytes unused, then the next-hop MTU | <Cite rfc={1191} section="4" /> |
| Redirect                           | IPv4 address of the better router    | <Cite rfc={792} page={12} />     |
| Parameter problem                  | Pointer to the invalid byte, then 3 bytes unused | <Cite rfc={792} page={8} /> |
| Time exceeded                      | Unused                               | <Cite rfc={792} page={6} />      |

### What a host must support

Every host must answer echo requests, and the reply must include all of the data received. A host may ignore echo requests sent to a broadcast or multicast address. <Cite rfc={1122} section="3.2.2.6" page={42} />
