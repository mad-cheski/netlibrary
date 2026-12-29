<script>
	import Example from '#lib/components/Example.svelte';
</script>

### Reading the fields

<Example title="Where each field starts" beej={['byte-order']}>
{#snippet c()}

The C library does not include the DHCP format. A program that reads or writes these messages uses the offsets.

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

The RFC counts the cookie as the first four bytes of the options.

{/snippet}
</Example>
