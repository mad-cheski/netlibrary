<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Ethernet solves a local problem: several devices share a network, and each piece of data must reach the right one. Data travels in units called **frames**. Each frame starts with the address of the receiver, then the address of the sender, then a number that says what is inside. <Cite rfc={9542} section="3" />

The addresses are **MAC addresses**, 48-bit numbers normally written as six pairs of hexadecimal digits. The first part of a global address is a prefix assigned to an organization by the IEEE. The organization chooses the rest. <Cite rfc={9542} section="2.1" />

A frame never leaves its local network. To reach a device elsewhere, a host sends the frame to a router, which takes out the packet and places it in a new frame for the next network. Moving packets between networks is the job of [IPv4](/protocols/ipv4).
