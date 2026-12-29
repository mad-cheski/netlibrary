<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

[IP](/protocols/ipv4) may lose packets, repeat them or deliver them out of order. TCP hides all of that. A program writes bytes on one side, and the same bytes come out on the other side, in the same order. <Cite rfc={9293} section="2.2" />

Four mechanisms make it work:

- **A connection.** Before any data, the two sides agree to talk and choose their starting numbers. <Cite rfc={9293} section="3.5" />
- **Numbered bytes.** Every byte has a number. The receiver confirms what arrived, and the sender repeats what was not confirmed. <Cite rfc={9293} section="3.4" />
- **Flow control.** The receiver says how much it can take, so a fast sender does not overwhelm a slow receiver. <Cite rfc={9293} section="3.8.6" />
- **Congestion control.** The sender starts slowly, speeds up while all goes well and slows down when packets are lost, so that it does not overload the network. <Cite rfc={5681} section="3.1" />

TCP carries a **stream** of bytes, not messages. If a program writes twice, the other side may read everything at once, or in five pieces. Programs that need messages must mark where each one ends. <Cite rfc={9293} section="2.2" /> <Cite rfc={9293} section="3.7" />

The price is time and memory: a connection takes one round trip to open, and both sides must remember it. When that is too much, there is [UDP](/protocols/udp).
