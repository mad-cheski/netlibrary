<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

An address is eight groups of four hexadecimal digits. The same address can be written in many ways, so RFC 5952 sets the form that programs should print. Take 2001:0DB8:0000:0000:0000:0000:0002:0001:

| Rule                                                | Result                | Source                                  |
| --------------------------------------------------- | --------------------- | --------------------------------------- |
| Use lowercase                                       | 2001:0db8:0000:0000:0000:0000:0002:0001 | <Cite rfc={5952} section="4.3" /> |
| Drop zeros at the start of each group               | 2001:db8:0:0:0:0:2:1  | <Cite rfc={5952} section="4.1" />       |
| Replace the longest run of zero groups with `::`    | 2001:db8::2:1         | <Cite rfc={5952} section="4.2.3" />     |

`::` may appear only once. It is never used for a single group. If two runs are equally long, it replaces the first.

<Example title="Printing and comparing addresses" beej={['ip-addresses-part-deux', 'inet_ntopman']}>
{#snippet c()}

Give `inet_ntop()` a buffer of `INET6_ADDRSTRLEN` bytes. To compare two addresses, compare their bytes: the same address can be written in several ways, so comparing text gives wrong answers.

```c [ip6_hdr.c] src=./c/ip6_hdr.c
```

```c [ip6_hdr_test.c] src=./c/ip6_hdr_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ip6_hdr_test.c -o ip6_hdr_test && ./ip6_hdr_test
```

It prints:

```text src=./c/ip6_hdr_test.out
```

A link-local address is valid on one link only, so it is not enough to open a connection. Put the number of the interface, from `if_nametoindex()`, in `sin6_scope_id`.

{/snippet}
</Example>

### Prefix and interface identifier

A slash gives the length of the prefix, as in IPv4. In 2001:db8:0:1::10/64, the first 64 bits identify the network and the last 64 identify the interface. Networks with devices normally use /64, because the identifier is defined as 64 bits long. <Cite rfc={4291} section="2.5.1" />

### Groups on the local network

A multicast address reaches every device in a group. <Cite rfc={4291} section="2.7.1" />

| Address              | Who listens |
| -------------------- | --------------------------------------------- |
| ff02::1              | Every device on the link |
| ff02::2              | Every router on the link |
| ff02::1:ffXX:XXXX    | Devices whose address ends in those 24 bits |

On Ethernet, the destination MAC address is 33-33 followed by the last 32 bits of the IPv6 address. A packet for ff02::1 goes to 33-33-00-00-00-01. <Cite rfc={2464} section="7" />

### Example addresses

2001:db8::/32 is reserved for documentation, and the examples on this site use it. <Cite rfc={3849} section="2" /> Since 2024, 3fff::/20 is reserved as well, for examples of larger networks. <Cite rfc={9637} section="6" />
