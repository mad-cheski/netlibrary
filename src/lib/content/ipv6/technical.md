<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Writing an address

An address is eight groups of four hexadecimal digits. The same address can be written in many ways, so RFC 5952 sets the form that programs should print. Take 2001:0DB8:0000:0000:0000:0000:0002:0001:

| Rule                                                | Result                | Source                                  |
| --------------------------------------------------- | --------------------- | --------------------------------------- |
| Use lowercase                                       | 2001:0db8:0000:0000:0000:0000:0002:0001 | <Cite rfc={5952} section="4.3" /> |
| Drop zeros at the start of each group               | 2001:db8:0:0:0:0:2:1  | <Cite rfc={5952} section="4.1" />       |
| Replace the longest run of zero groups with `::`    | 2001:db8::2:1         | <Cite rfc={5952} section="4.2.3" />     |

`::` may appear only once. <Cite rfc={4291} section="2.2" /> It is never used for a single group. If two runs are equally long, it replaces the first. <Cite rfc={5952} section="4.2" />

### Prefix and interface identifier

A slash gives the length of the prefix, as in IPv4. In 2001:db8:0:1::10/64, the first 64 bits identify the network and the last 64 identify the interface. Networks with devices normally use /64, because the identifier is defined as 64 bits long. <Cite rfc={4291} section="2.5.1" />

### Size limits

| Limit                                        | Value        | Source                              |
| -------------------------------------------- | ------------ | ----------------------------------- |
| Smallest MTU a link may have                 | 1280 bytes   | <Cite rfc={8200} section="5" />     |
| Largest packet on Ethernet, by default       | 1500 bytes   | <Cite rfc={2464} section="2" />     |
| Largest payload the length field can express | 65,535 bytes | <Cite rfc={8200} section="3" />     |
| Largest reassembled packet a host must accept | 1500 bytes  | <Cite rfc={8200} section="5" />     |
| Time to wait for missing fragments           | 60 s         | <Cite rfc={8200} section="4.5" />   |

### Fragment header

Only the sender adds this 8-byte header. It comes after the IPv6 header and after any headers that routers must read. It has the fields that IPv4 keeps in every packet: a fragment offset in units of 8 bytes, a “more fragments” flag and an identification, which grows from 16 to 32 bits. <Cite rfc={8200} section="4.5" />

### Checksums

The IPv6 header has no checksum, so the protocols above must protect the addresses. [TCP](/protocols/tcp), [UDP](/protocols/udp) and [ICMPv6](/protocols/icmpv6) include a **pseudo-header** in their own checksum: both addresses, the length and the next header value. It is never sent. This is also why UDP may not leave its checksum at zero, except in some tunnels. <Cite rfc={8200} section="8.1" />

### Multicast on the local network

| Address              | Who listens                                   | Source                              |
| -------------------- | --------------------------------------------- | ----------------------------------- |
| ff02::1              | Every device on the link                      | <Cite rfc={4291} section="2.7.1" /> |
| ff02::2              | Every router on the link                      | <Cite rfc={4291} section="2.7.1" /> |
| ff02::1:ffXX:XXXX    | Devices whose address ends in those 24 bits   | <Cite rfc={4291} section="2.7.1" /> |

On Ethernet, the destination MAC address is 33-33 followed by the last 32 bits of the IPv6 address. A packet for ff02::1 goes to 33-33-00-00-00-01. <Cite rfc={2464} section="7" />

### Protection against distant senders

Neighbor solicitations and advertisements are sent with a hop limit of 255, and receivers discard any other value. A packet that crossed a router would arrive with less, so nobody outside the link can forge one. <Cite rfc={4861} section="7.1.1" /> <Cite rfc={4861} section="7.1.2" />

### Example addresses

2001:db8::/32 is reserved for documentation, and the examples on this site use it. <Cite rfc={3849} section="2" /> Since 2024, 3fff::/20 is reserved as well, for examples of larger networks. <Cite rfc={9637} section="6" />
