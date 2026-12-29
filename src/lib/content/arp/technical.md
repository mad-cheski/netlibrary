<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### What a receiver does

1. Check that it supports the hardware type and the protocol type.
2. If the sender’s IPv4 address is already in the table, update its MAC address.
3. Check whether the target address is its own. If it is not, stop.
4. Add the sender to the table, if step 2 did not find it there.
5. If the operation is a request, swap the sender and target fields, fill in its own MAC address and send the reply.

This is the procedure from <Cite rfc={826} />. Nothing in it verifies that the sender is telling the truth. Any device on the network can claim any address, which is the basis of the attack known as ARP spoofing. <Cite rfc={5227} section="5" />

### Rules for hosts

| Topic           | Rule                                                                 |
| --------------- | -------------------------------------------------------------------- |
| Old entries     | There must be a way to remove out-of-date entries from the cache     |
| Repeat requests | Limited, with a recommended maximum of 1 per second per destination  |
| Waiting packets | At least the latest packet should be kept until the address is found |

These come from <Cite rfc={1122} section="2.3.2.1" page={22} /> and <Cite rfc={1122} section="2.3.2.2" page={24} />.

### Checking for duplicate addresses

Before using an address, a host sends 3 probes, 1 to 2 seconds apart. If nobody claims the address, the host sends 2 announcements, 2 seconds apart. <Cite rfc={5227} section="1.1" /> <Cite rfc={5227} section="2.3" />
