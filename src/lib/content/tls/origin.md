<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

TLS began as **SSL**, made by Netscape so that people could safely type things like a card number into a web page. Its last version, SSL 3.0, dates from November 1996. It was never an official standard, and was only published for the historical record in 2011. <Cite rfc={6101} />

The IETF took over the work and gave it a new name. TLS 1.0, published in January 1999, was SSL 3.0 with small changes. <Cite rfc={2246} section="1" /> Versions 1.1 and 1.2 followed in 2006 and 2008. <Cite rfc={4346} /> <Cite rfc={5246} /> People still say SSL, but every version with that name has been forbidden since 2015. <Cite rfc={7568} section="3" />

**TLS 1.3**, from August 2018, was a larger change. <Cite rfc={8446} /> It removed the old algorithms and encrypted most of the handshake, <Cite rfc={9846} section="1.3" /> which now takes one round trip instead of two. <Cite rfc={9846} section="2" /> <Cite rfc={5246} section="7.3" /> The text was revised in July 2026, and the version number stayed the same. <Cite rfc={9846} section="1.2" />
