<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

`<netinet/icmp6.h>` declares the ICMPv6 structs and constants. The names are the same on Linux, macOS and the BSDs.

| Field                    | Member                             | Note                                                     |
| ------------------------ | ---------------------------------- | -------------------------------------------------------- |
| Type                     | `icmp6_type`                       | `ICMP6_ECHO_REQUEST`, `ND_NEIGHBOR_SOLICIT`              |
| Code                     | `icmp6_code`                       | For type 1: `ICMP6_DST_UNREACH_NOPORT`                   |
| Checksum                 | `icmp6_cksum`                      | Leave it at zero when you send through a raw ICMPv6 socket |
| Identifier, sequence     | `icmp6_id`, `icmp6_seq`            | Use `htons()` and `ntohs()`                              |
| MTU in “packet too big”  | `icmp6_mtu`                        | Use `ntohl()`                                            |
| Target of a solicitation | `nd_ns_target`                     | In `struct nd_neighbor_solicit`                          |
| Flags of an advertisement | `nd_na_flags_reserved`            | Test with `ND_NA_FLAG_SOLICITED`. No conversion needed   |

Unlike ICMP for IPv4, the kernel fills in the checksum of messages sent through a raw ICMPv6 socket, because it depends on the source address that the kernel chooses. <Cite rfc={3542} section="3.1" />

### Building a neighbor solicitation

The group and the Ethernet address both come from the address being looked up. <Cite rfc={4291} section="2.7.1" /> <Cite rfc={2464} section="7" />

```c [nd_solicit.c] src=./c/nd_solicit.c
```

```c [nd_solicit_test.c] src=./c/nd_solicit_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra nd_solicit_test.c -o nd_solicit_test && ./nd_solicit_test
```

It prints:

```text src=./c/nd_solicit_test.out
```

If you send the frame yourself, use a hop limit of 255 and calculate the checksum with the [function from the IPv6 page](/protocols/ipv6#c).

### Reading the options

The length of an option counts units of 8 bytes. A length of zero would keep a careless loop in the same place forever, so the RFC tells receivers to discard the whole message. <Cite rfc={4861} section="4.6" />

```c [nd_options.c] src=./c/nd_options.c
```

```c [nd_options_test.c] src=./c/nd_options_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra nd_options_test.c -o nd_options_test && ./nd_options_test
```

It prints:

```text src=./c/nd_options_test.out
```
