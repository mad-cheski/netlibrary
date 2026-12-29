<script>
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

Each header names the next one. The receiver follows the chain until it finds something that is not an extension header.

<EncapsulationDiagram
	caption="A fragment of a UDP datagram. Next header [44](#code-fragment) announces the fragment header, and [17](#code-udp) announces UDP."
	cites={[{ rfc: 8200, section: '4' }, { rfc: 8200, section: '4.5' }]}
	parts={[
		{ label: 'IPv6 header', size: '40 bytes, next header 44', layer: 'internet', grow: 3 },
		{ label: 'Fragment header', size: '8 bytes, next header 17', layer: 'internet', grow: 3 },
		{ label: 'UDP datagram', size: 'first piece', grow: 4 }
	]}
/>

In IPv4 the header length says where the data starts. In IPv6 you must follow the chain of extension headers, and each length in it comes from the network. Only the first fragment of a packet contains the header of the upper protocol, and its data is incomplete.

<Example title="Finding the payload">
{#snippet c()}

Before you read a TCP or UDP header from the result, check that `length` is large enough for it.

```c [ipv6.c] src=./c/ipv6.c
```

```c [ipv6_test.c] src=./c/ipv6_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra ipv6_test.c -o ipv6_test && ./ipv6_test
```

It prints:

```text src=./c/ipv6_test.out
```

{/snippet}
</Example>
