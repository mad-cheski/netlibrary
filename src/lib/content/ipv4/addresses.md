<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

An address has 32 bits, written as four decimal numbers from 0 to 255. The prefix length after the slash says how many of the leading bits identify the network. The remaining bits identify the host.

| Prefix | Addresses in the block | Old name       |
| ------ | ---------------------- | -------------- |
| /8     | 16,777,216             | Class A        |
| /16    | 65,536                 | Class B        |
| /24    | 256                    | Class C        |
| /30    | 4                      |                |
| /32    | 1                      | A single host  |

### Example addresses

192.0.2.0/24, 198.51.100.0/24 and 203.0.113.0/24 are reserved for documentation. The examples on this site use them. <Cite rfc={5737} section="3" />
