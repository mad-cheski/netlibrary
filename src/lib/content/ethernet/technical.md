<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Payload size

An Ethernet frame carries an IP packet of at most 1500 bytes. This limit is called the **MTU**, or maximum transmission unit. The payload also has a minimum of 46 bytes, and shorter packets are padded with zeros. <Cite rfc={894} page={1} />

### Three kinds of destination

| Kind      | Received by              | How to recognize it                   |
| --------- | ------------------------ | ------------------------------------- |
| Unicast   | One device               | Lowest bit of the first byte is 0     |
| Multicast | Devices in a group       | Lowest bit of the first byte is 1     |
| Broadcast | Every device             | All 48 bits are 1: FF-FF-FF-FF-FF-FF  |

The group bit is defined in <Cite rfc={9542} section="2.1.1" />, and the broadcast address for IP in <Cite rfc={894} page={2} />.

### Type or length

The two bytes after the addresses can hold either an EtherType or a payload length. The ranges do not overlap: EtherTypes start at 0x0600 (1536) and a length is never above 1500, so a receiver can always tell which one it has. The values in between, 1501 to 1535, are not valid as either. <Cite rfc={9542} section="3" /> <Cite rfc={1122} section="2.3.3" page={25} />

### Example addresses

The addresses 00-00-5E-00-53-00 to 00-00-5E-00-53-FF are reserved for documentation. The examples on this site use them. <Cite rfc={9542} section="2.1.4" />
