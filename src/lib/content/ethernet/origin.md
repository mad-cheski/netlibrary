<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Ethernet reached the internet standards in two versions. The first, known as Experimental Ethernet, ran at 3 Mbit/s and used 8-bit addresses. <Cite rfc={895} page={1} />

The version that lasted ran at 10 Mbit/s with 48-bit addresses. Digital, Intel and Xerox published its specification in September 1980, which is why this framing is also called DIX or Ethernet II. <Cite rfc={894} page={3} /> In April 1984, RFC 894 defined how to place IP packets inside it. <Cite rfc={894} page={1} />

The IEEE then standardized its own variant, 802.3, which put a length where Ethernet II had a type. In February 1988, RFC 1042 described how to carry IP in that format. <Cite rfc={1042} page={1} /> In 1989, the host requirements settled the question: every host on Ethernet must support the RFC 894 format, and sending the other one is optional. <Cite rfc={1122} section="2.3.3" page={24} />
