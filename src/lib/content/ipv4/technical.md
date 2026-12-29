<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Addresses and prefixes

An address has 32 bits, written as four decimal numbers from 0 to 255. The prefix length after the slash says how many of the leading bits identify the network. The remaining bits identify the host. <Cite rfc={4632} section="3.1" />

| Prefix | Addresses in the block | Old name       |
| ------ | ---------------------- | -------------- |
| /8     | 16,777,216             | Class A        |
| /16    | 65,536                 | Class B        |
| /24    | 256                    | Class C        |
| /30    | 4                      |                |
| /32    | 1                      | A single host  |

### Choosing the next hop

A router compares the destination address with every route it knows and keeps the most specific match. With routes for 198.51.0.0/16 and 198.51.100.0/24, a packet for 198.51.100.7 follows the second one, because 24 bits match instead of 16. <Cite rfc={1812} section="5.2.4.3" />

### Size limits

| Limit                                | Value         | Source                                          |
| ------------------------------------ | ------------- | ----------------------------------------------- |
| Largest possible packet              | 65,535 bytes  | <Cite rfc={791} section="3.1" />                |
| Smallest size every host must accept | 576 bytes     | <Cite rfc={1122} section="3.3.2" page={56} />   |
| Largest packet on Ethernet           | 1500 bytes    | <Cite rfc={894} page={1} />                     |
| Time to wait for missing fragments   | 60 to 120 s   | <Cite rfc={1122} section="3.3.2" page={57} />   |

### Header checksum

Set the checksum field to zero, add the header as 16-bit numbers in one’s complement arithmetic, then invert every bit of the result. To verify, a receiver adds everything including the checksum and expects all bits to be 1. <Cite rfc={791} section="3.1" />

### Example addresses

192.0.2.0/24, 198.51.100.0/24 and 203.0.113.0/24 are reserved for documentation. The examples on this site use them. <Cite rfc={5737} section="3" />
