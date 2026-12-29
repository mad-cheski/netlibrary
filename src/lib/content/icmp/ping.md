<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Ping measures the time between a request and its reply.

<SequenceDiagram
	caption="Two echo requests. The [identifier](#field-identifier) stays the same, and the [sequence number](#field-sequence) goes up."
	cites={[{ rfc: 792, page: 14 }]}
	left="192.0.2.10"
	right="198.51.100.7"
	steps={[
		{ from: 'left', message: 'Echo request, sequence 1', note: '[Type 8](#code-echo-request), code 0, with 56 bytes of data.' },
		{ from: 'right', message: 'Echo reply, sequence 1', note: '[Type 0](#code-echo-reply), with the same identifier and the same data.' },
		{ from: 'left', message: 'Echo request, sequence 2', note: '[Type 8](#code-echo-request) again, for the next request.' },
		{ from: 'right', message: 'Echo reply, sequence 2', note: 'The number matches the reply to its request.' }
	]}
/>

Every host must answer echo requests, and the reply must include all of the data received. A host may ignore echo requests sent to a broadcast or multicast address. <Cite rfc={1122} section="3.2.2.6" page={42} />

<Example title="Building an echo request">
{#snippet c()}

Set the checksum field to zero, calculate over the whole message and then store the result.

```c [icmp.c] src=./c/icmp.c
```

```c [icmp_test.c] src=./c/icmp_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra icmp_test.c -o icmp_test && ./icmp_test
```

It prints:

```text src=./c/icmp_test.out
```

{/snippet}
</Example>

The [ping program](/programs/ping) sends these messages for real and explains each step.
