<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

A device looks for 2001:db8:0:1::1. The end of that address, 00:0001, reappears in the group and in the Ethernet destination.

<EncapsulationDiagram
	caption="[Type 135](#code-neighbor-solicitation) is a neighbor solicitation. It names three destinations: a MAC address, a group and the address being looked up."
	cites={[{ rfc: 4861, section: '4.3' }, { rfc: 4291, section: '2.7.1' }, { rfc: 2464, section: '7' }]}
	parts={[
		{ label: 'Ethernet header', size: 'to 33-33-FF-00-00-01', layer: 'link', grow: 1 },
		{ label: 'IPv6 header', size: 'to ff02::1:ff00:1', layer: 'internet', grow: 1 },
		{ label: 'ICMPv6, type 135', size: 'target 2001:db8:0:1::1', layer: 'internet', grow: 1.1 }
	]}
/>

The [IPv6 page](/protocols/ipv6#neighbors) shows the whole conversation, and also how a device [gets an address](/protocols/ipv6#autoconfiguration) and [learns the path MTU](/protocols/ipv6#large). All three use ICMPv6.

<Example title="Building a neighbor solicitation">
{#snippet c()}

The group and the Ethernet address both come from the address being looked up.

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

If you send the frame yourself, use a hop limit of 255 and calculate the checksum with the [function from the IPv6 page](/protocols/ipv6#checksum).

{/snippet}
</Example>

### Only from the same link

Neighbor Discovery messages are sent with a hop limit of 255, and receivers discard them if any other value arrives. Routers lower the hop limit, so a message from outside the link can never have it. <Cite rfc={4861} section="7.1" />

This stops distant attackers, but not a device on the same link, which can still pretend to be a router or a neighbor.
