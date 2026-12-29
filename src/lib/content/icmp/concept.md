<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

[IPv4](/protocols/ipv4) sends packets without knowing whether they arrive. When a router or host has to discard one, ICMP is how it tells the sender what happened. <Cite rfc={791} section="1.4" /> It gives feedback, but it does not make IPv4 reliable: some packets still disappear without any report. <Cite rfc={792} page={1} />

Messages come in two groups. <Cite rfc={1122} section="3.2.2" page={38} />

- **Errors** report a problem with a specific packet, such as an unreachable destination.
- **Queries** ask a question and expect an answer. The echo request, used by ping, is the best known.

An error message includes the header and at least the first 8 data bytes of the packet that caused it. That is enough for the sender to tell which program sent the packet. <Cite rfc={1122} section="3.2.2" page={38} />
