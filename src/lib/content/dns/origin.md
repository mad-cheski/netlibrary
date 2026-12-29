<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

In the early Internet, every name was in one file, HOSTS.TXT. A central office edited it, and each host downloaded a copy. As the network grew, the file changed too often and the downloads became too heavy. <Cite rfc={1034} section="2.1" />

Paul Mockapetris described a replacement in November 1983: names organized as a tree, where each organization looks after its own branch. <Cite rfc={882} /> <Cite rfc={883} /> After some years of experience, a revised version came out in November 1987. It is still the base of DNS today. <Cite rfc={1034} section="2.1" /> <Cite rfc={1035} />

What it lacked was security. **DNSSEC** added signatures, so that a false record can be noticed. <Cite rfc={4033} section="3.1" /> Later came encryption between the user and the resolver, over TLS in 2016 <Cite rfc={7858} section="1" /> and over HTTPS in 2018. <Cite rfc={8484} section="1" />
