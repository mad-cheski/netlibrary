<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

Dots are not sent. Each part of the name has its length in front, and a zero marks the end. When a name appears again, two bytes point back to the first one.

<EncapsulationDiagram
	caption="A reply that uses the name twice. A pointer starts with two bits set to 1. The other 14 say where to continue reading, so 0xC00C means byte 12."
	cites={[{ rfc: 1035, section: '4.1.2' }, { rfc: 1035, section: '4.1.4' }]}
	parts={[
		{ label: '3 www', size: 'byte 12', layer: 'application', grow: 1 },
		{ label: '7 example', size: 'byte 16', layer: 'application', grow: 1.4 },
		{ label: '3 com', size: 'byte 24', layer: 'application', grow: 1 },
		{ label: '0', size: 'byte 28', layer: 'application', grow: 0.9 },
		{ label: 'Type, class', size: '4 bytes', grow: 1.3 },
		{ label: '0xC00C', size: 'see byte 12', layer: 'application', grow: 1.3 }
	]}
/>

<Example title="Building a question" beej={['byte-order']}>
{#snippet c()}

The length in front of each part takes the place of the dots.

```c [dns_query.c] src=./c/dns_query.c
```

```c [dns_query_test.c] src=./c/dns_query_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dns_query_test.c -o dns_query_test && ./dns_query_test
```

It prints:

```text src=./c/dns_query_test.out
```

The ID must be impossible to guess. Take it from the system with `getrandom()` or `arc4random()`, never from `rand()` or a counter. <Cite rfc={5452} section="9.2" />

{/snippet}
</Example>

### Following a pointer

Pointers are the classic trap of DNS parsers. A message can contain a pointer to itself, and a careless loop never ends. In this function, every pointer must lead further back than the one before.

<Example title="Reading a name">
{#snippet c()}

```c [dns_name.c] src=./c/dns_name.c
```

```c [dns_name_test.c] src=./c/dns_name_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dns_name_test.c -o dns_name_test && ./dns_name_test
```

It prints:

```text src=./c/dns_name_test.out
```

{/snippet}
</Example>

### Reading the answer

<Example title="Collecting the addresses">
{#snippet c()}

To skip a name, there is no need to follow the pointer: it is always the end of the name.

```c [dns_answer.c] src=./c/dns_answer.c
```

```c [dns_answer_test.c] src=./c/dns_answer_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dns_answer_test.c -o dns_answer_test && ./dns_answer_test
```

It prints:

```text src=./c/dns_answer_test.out
```

Before you trust a reply, also check that it came from the server you asked and repeats your question. <Cite rfc={5452} section="9.1" /> This example accepts every address in the answer. A complete resolver also checks that each record belongs to the name you asked for, or to a name its aliases lead to.

{/snippet}
</Example>
