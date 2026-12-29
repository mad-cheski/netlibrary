<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

| Part     | Size           | Meaning |
| -------- | -------------- | ----------------------------------------------- |
| Code     | 1 byte         | Which option it is |
| Length   | 1 byte         | Bytes in the value, without these two |
| Value    | 0 to 255 bytes | The setting itself |

Options 0 (padding) and 255 (end) are a single byte, with no length. <Cite rfc={2132} section="2" /> A value longer than 255 bytes is split over several options with the same code, and the receiver joins them.

<Example title="Finding an option">
{#snippet c()}

The length comes from the network, so every step checks how many bytes are left. Padding and the end marker have no length byte.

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

A complete client also joins options that are split and looks at option 52, which says that the options continue in the `sname` and `file` fields.

{/snippet}
</Example>
