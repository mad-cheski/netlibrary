<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

| Kind      | Received by              | How to recognize it                   |
| --------- | ------------------------ | ------------------------------------- |
| Unicast   | One device               | Lowest bit of the first byte is 0     |
| Multicast | Devices in a group       | Lowest bit of the first byte is 1     |
| Broadcast | Every device             | All 48 bits are 1: FF-FF-FF-FF-FF-FF  |

The group bit is defined in <Cite rfc={9542} section="2.1.1" />, and the broadcast address for IP in <Cite rfc={894} page={2} />.

### Example addresses

The addresses 00-00-5E-00-53-00 to 00-00-5E-00-53-FF are reserved for documentation. The examples on this site use them. <Cite rfc={9542} section="2.1.4" />
