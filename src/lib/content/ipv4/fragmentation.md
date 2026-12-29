<script>
	import Example from '#lib/components/Example.svelte';
	import FragmentDiagram from '#lib/components/FragmentDiagram.svelte';
</script>

When a packet is too large for the next link and the [DF flag](#code-df-don-t-fragment) is 0, the router splits it. Each fragment is a complete IPv4 packet with its own header. Only the destination puts the pieces back together.

<FragmentDiagram
	totalLength={4000}
	mtu={1500}
	caption="A 4000-byte packet split for Ethernet. The [offset](#field-fragment-offset) counts units of 8 bytes: 185 × 8 = 1480. [MF](#code-mf-more-fragments) is 0 only in the last fragment."
	cites={[{ rfc: 791, section: '3.2' }, { rfc: 791, section: '2.3' }]}
/>

<Example title="Reading the flags with struct iphdr" beej={['byte-order']}>
{#snippet c()}

The flags and the offset share 16 bits. Two mistakes are common: testing `IP_DF` before calling `ntohs()`, and forgetting that the offset counts units of 8 bytes.

```c [iphdr.c] src=./c/iphdr.c
```

```c [iphdr_test.c] src=./c/iphdr_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra iphdr_test.c -o iphdr_test && ./iphdr_test
```

It prints:

```text src=./c/iphdr_test.out
```

{/snippet}
</Example>
