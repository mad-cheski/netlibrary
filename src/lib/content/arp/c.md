<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

`<netinet/if_ether.h>` declares `struct ether_arp`, which covers all 28 bytes for IPv4 over Ethernet.

| Field               | Member                   | Note                                       |
| ------------------- | ------------------------ | ------------------------------------------ |
| Hardware type       | `ea_hdr.ar_hrd`          | `htons(ARPHRD_ETHER)`                      |
| Protocol type       | `ea_hdr.ar_pro`          | `htons(ETHERTYPE_IP)`                      |
| Address lengths     | `ea_hdr.ar_hln`, `ar_pln` | 6 and 4                                   |
| Operation           | `ea_hdr.ar_op`           | `htons(ARPOP_REQUEST)` or `htons(ARPOP_REPLY)` |
| Sender MAC and IPv4 | `arp_sha`, `arp_spa`     | Byte arrays, so no conversion              |
| Target MAC and IPv4 | `arp_tha`, `arp_tpa`     | Byte arrays, so no conversion              |

The three 16-bit fields are sent with the most significant byte first, and there is no padding between addresses. <Cite rfc={826} />

### Building a request and a reply

Before answering, check that the packet is a request and that it asks about your own address. The reply reuses the same buffer: swap the two sides, add your MAC address and change the operation. <Cite rfc={826} />

```c [arp.c] src=./c/arp.c
```

```c [arp_test.c] src=./c/arp_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra arp_test.c -o arp_test && ./arp_test
```

It prints:

```text src=./c/arp_test.out
```
