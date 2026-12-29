<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### The lease in numbers

| Moment                     | Default                    | With a lease of 24 hours  | Source                                                               |
| -------------------------- | -------------------------- | ------------------------- | -------------------------------------------------------------------- |
| T1, start of renewing      | 50% of the lease           | 12 hours                  | <Cite rfc={2131} section="4.4.5" /> <Cite rfc={2132} section="9.11" /> |
| T2, start of rebinding     | 87.5% of the lease         | 21 hours                  | <Cite rfc={2131} section="4.4.5" /> <Cite rfc={2132} section="9.12" /> |
| End of the lease           | 100%                       | 24 hours                  | <Cite rfc={2131} section="4.4.5" />                                  |

The server can choose other values. A lease of 0xFFFFFFFF seconds never ends. <Cite rfc={2131} section="3.3" />

### When nobody answers

UDP does not repeat lost messages, so the client does. It waits about 4 seconds, then about 8, and doubles the time up to 64 seconds. A random part of up to one second keeps the devices from all asking at the same moment, for example after a power cut. <Cite rfc={2131} section="4.1" />

That is for getting an address. To renew one, there is no hurry: the device waits for half of the time left until the next step, but at least 60 seconds. <Cite rfc={2131} section="4.4.5" />

If no server ever answers, many systems choose an address that starts with **169.254** by themselves. It works only between devices on the same link. Seeing one of these is a sign that DHCP failed. <Cite rfc={3927} section="1" /> <Cite rfc={3927} section="2.1" />

### Two devices, one address

Both sides check that an address is free. The server can try to ping it before the offer, and the device asks with ARP before it starts using it. If someone answers, the device sends a DECLINE and starts again. <Cite rfc={2131} section="3.1" /> <Cite rfc={5227} section="2.1" />

### How options are stored

| Part     | Size           | Meaning                                         | Source                              |
| -------- | -------------- | ----------------------------------------------- | ----------------------------------- |
| Code     | 1 byte         | Which option it is                              | <Cite rfc={2132} section="2" />     |
| Length   | 1 byte         | Bytes in the value, without these two           | <Cite rfc={2132} section="2" />     |
| Value    | 0 to 255 bytes | The setting itself                              | <Cite rfc={2132} section="2" />     |

Options 0 (padding) and 255 (end) are a single byte, with no length. <Cite rfc={2132} section="2" /> A value longer than 255 bytes is split over several options with the same code, and the receiver joins them. <Cite rfc={3396} section="1" />

### No security

DHCP does not verify who is talking. Any device on the network can act as a server and give out a false router or DNS server, and so redirect the traffic of everyone who accepts it. <Cite rfc={2131} section="7" /> Many switches can block offers that come from ports where no server should be, a function often called DHCP snooping.
