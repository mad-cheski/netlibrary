<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Size limits

| Limit                                 | Value        | Source                               |
| ------------------------------------- | ------------ | ------------------------------------ |
| Smallest datagram, with no data       | 8 bytes      | <Cite rfc={768} page={2} />          |
| Most data in one datagram over IPv4   | 65,507 bytes | <Cite rfc={8085} section="1" />      |
| Most data in one datagram over IPv6   | 65,527 bytes | <Cite rfc={8085} section="1" />      |

These limits are not a good target. A datagram larger than the path MTU is split into fragments, and losing one fragment loses all of it. Some networks drop fragments altogether, so programs should keep each datagram small enough for one packet. <Cite rfc={8085} section="3.2" />

### Checksum

The checksum covers the header, the data and a **pseudo-header** taken from IP: both addresses, the protocol number and the length. A datagram delivered to the wrong host therefore fails the test. <Cite rfc={768} page={2} />

The value zero is special:

- **Over IPv4,** it means “no checksum”. A sender whose calculation gives zero sends 0xFFFF instead, which is equivalent. <Cite rfc={768} page={2} />
- **Over IPv6,** it is not allowed, except in some tunnels, and the receiver discards the datagram. <Cite rfc={8200} section="8.1" />

A host discards a datagram with a wrong checksum without telling anyone. <Cite rfc={1122} section="4.1.3.4" page={78} />

### What is left to the program

| If the program needs           | It must                                                | Source                                  |
| ------------------------------ | ------------------------------------------------------ | --------------------------------------- |
| Every message to arrive        | Set a timer and send again                             | <Cite rfc={8085} section="3.3" />       |
| Messages in order, only once   | Number them, and drop the repeated ones                | <Cite rfc={8085} section="3.3" />       |
| To send a lot of data          | Slow down when the network is congested                | <Cite rfc={8085} section="3.1" />       |
| Large messages                 | Split them into pieces that fit in one packet          | <Cite rfc={8085} section="3.2" />       |

A program that needs all of this should consider TCP or another protocol that already does it. <Cite rfc={8085} section="3" />
