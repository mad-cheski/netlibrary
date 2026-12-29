<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

`<net/ethernet.h>` declares `struct ether_header`, and the 14 bytes match the frame exactly.

| Field           | Member        | Note                                                          |
| --------------- | ------------- | ------------------------------------------------------------- |
| Destination MAC | `ether_dhost` | 6 bytes, in the order they are sent                           |
| Source MAC      | `ether_shost` | 6 bytes, in the order they are sent                           |
| EtherType       | `ether_type`  | Use `ntohs()`, then compare with `ETHERTYPE_IP` or `ETHERTYPE_ARP` |

The payload has no length field in this format. A short packet arrives padded to 46 bytes, so read the real length from the protocol inside. <Cite rfc={894} page={1} />

### Parsing a frame

Reading byte by byte works on any CPU, needs no packed struct and makes the length check explicit.

```c [ethernet.c] src=./c/ethernet.c
```

```c [ethernet_test.c] src=./c/ethernet_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ethernet_test.c -o ethernet_test && ./ethernet_test
```

It prints:

```text src=./c/ethernet_test.out
```
