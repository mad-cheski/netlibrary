<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Jon Postel published UDP on 28 August 1980, in a document of only three pages. [TCP](/protocols/tcp) already existed for programs that needed reliable delivery. UDP was for the others: programs that wanted to send a message with as little protocol as possible. The first uses it lists are a name server and a simple file transfer. <Cite rfc={768} page={3} />

It was never replaced. A review of the Internet protocols in 1989 found no known errors in it. <Cite rfc={1122} section="4.1.2" page={77} />

UDP is also the base for newer designs. QUIC, published in 2021, builds secure and reliable connections on top of it. <Cite rfc={9000} section="1" />
