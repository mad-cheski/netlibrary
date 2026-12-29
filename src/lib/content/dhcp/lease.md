<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

A lease of 24 hours, if nobody answers the renewals. Normally the server answers the first one, and the count starts again.

<EncapsulationDiagram
	timeline
	caption="The life of a lease, not to scale. The device asks for more time at half of it, long before it runs out."
	cites={[{ rfc: 2131, section: '4.4.5' }]}
	parts={[
		{ label: 'BOUND', size: '0 to 12 hours', layer: 'application', grow: 2.4 },
		{ label: 'RENEWING', size: '12 to 21 hours', layer: 'application', grow: 1.8 },
		{ label: 'REBINDING', size: '21 to 24 hours', layer: 'application', grow: 1.3 },
		{ label: 'No address', size: 'after 24 hours', grow: 1.2 }
	]}
/>

- **[BOUND](#code-bound):** the device uses the address and stays quiet.
- **[RENEWING](#code-renewing):** it asks the server that gave it the address, directly and not by broadcast.
- **[REBINDING](#code-rebinding):** that server did not answer, so it asks any server by broadcast.
- **No address:** the lease is over. The device must stop using the address at once and start from the beginning.

<SequenceDiagram
	caption="A normal renewal takes two messages."
	cites={[{ rfc: 2131, section: '4.4.5' }]}
	left="Device"
	right="DHCP server"
	steps={[
		{ from: 'left', message: '[REQUEST](#code-request): may I keep 192.0.2.10?', note: 'Half of the lease has passed.', states: ['[RENEWING](#code-renewing)'] },
		{ from: 'right', message: '[ACK](#code-ack): yes, for another 24 hours', note: 'The device can use the address without interruption.', states: ['[BOUND](#code-bound)'] }
	]}
/>

### The lease in numbers

| Moment                     | Default                    | With a lease of 24 hours |
| -------------------------- | -------------------------- | ------------------------- |
| T1, start of renewing      | 50% of the lease           | 12 hours |
| T2, start of rebinding     | 87.5% of the lease         | 21 hours |
| End of the lease           | 100%                       | 24 hours |

The server can choose other values. <Cite rfc={2131} section="4.4.5" /> A lease of 0xFFFFFFFF seconds never ends.

<Example title="Calculating the renewal times">
{#snippet c()}

The server can send T1 and T2. If it does not, or if they make no sense, use the defaults.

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

{/snippet}
</Example>
