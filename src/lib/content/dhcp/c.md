<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

There are none: the C library does not include the DHCP format. A program that reads or writes these messages uses the offsets.

| Field                    | Name in the RFC | Offset | Size      |
| ------------------------ | --------------- | ------ | --------- |
| Operation                | `op`            | 0      | 1 byte    |
| Transaction ID           | `xid`           | 4      | 4 bytes   |
| Flags                    | `flags`         | 10     | 2 bytes   |
| “Your” address           | `yiaddr`        | 16     | 4 bytes   |
| Relay agent address      | `giaddr`        | 24     | 4 bytes   |
| Client hardware address  | `chaddr`        | 28     | 16 bytes  |
| Magic cookie             |                 | 236    | 4 bytes   |
| Options                  | `options`       | 240    | varies    |

The RFC counts the cookie as the first four bytes of the options. <Cite rfc={2131} section="3" />

### Finding an option

The length comes from the network, so every step checks how many bytes are left. Padding and the end marker have no length byte. <Cite rfc={2132} section="2" />

```c [dhcp_option.c] src=./c/dhcp_option.c
```

```c [dhcp_option_test.c] src=./c/dhcp_option_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dhcp_option_test.c -o dhcp_option_test && ./dhcp_option_test
```

It prints:

```text src=./c/dhcp_option_test.out
```

A complete client also joins options that are split and looks at option 52, which says that the options continue in the `sname` and `file` fields. <Cite rfc={3396} section="1" /> <Cite rfc={2132} section="9.3" />

### Building a DISCOVER message

BOOTP messages have at least 300 bytes. Some servers and relay agents ignore anything shorter, so the rest is filled with zeros. <Cite rfc={1542} section="2.1" />

```c [dhcp_discover.c] src=./c/dhcp_discover.c
```

```c [dhcp_discover_test.c] src=./c/dhcp_discover_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dhcp_discover_test.c -o dhcp_discover_test && ./dhcp_discover_test
```

It prints:

```text src=./c/dhcp_discover_test.out
```

Take the transaction ID from `getrandom()` or `arc4random()`. Sending the message takes some preparation: the socket needs `SO_BROADCAST`, port 68 normally requires administrator rights, and an interface without an address may need `SO_BINDTODEVICE` on Linux or a raw socket. Try it only on a network that you manage.

### Calculating the renewal times

The server can send T1 and T2. If it does not, or if they make no sense, use the defaults. <Cite rfc={2131} section="4.4.5" />

```c [dhcp_lease.c] src=./c/dhcp_lease.c
```

```c [dhcp_lease_test.c] src=./c/dhcp_lease_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dhcp_lease_test.c -o dhcp_lease_test && ./dhcp_lease_test
```

It prints:

```text src=./c/dhcp_lease_test.out
```

Count the time with `clock_gettime(CLOCK_BOOTTIME, …)` on Linux. The normal clock can be adjusted, and `CLOCK_MONOTONIC` stops there while the computer sleeps.
