<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Everything sent over [TCP](/protocols/tcp) can be read and changed by whoever is on the way: the Wi-Fi in a café, the provider, any router. TLS builds a protected channel on top of that connection. It gives three guarantees: <Cite rfc={9846} section="1" />

- **Nobody else can read it.** The data is encrypted.
- **Nobody can change it.** Any change is noticed, and the connection ends.
- **You are talking to the right server.** It proves its name with a certificate.

A program that already works over TCP can use TLS with few changes, because TLS does not care what it carries. <Cite rfc={9846} section="1" /> That is how HTTP became HTTPS, and mail, DNS and databases do the same. On this site TLS is part of layer 7, because it normally runs inside the program, as a library, and not in the operating system.

### What a certificate is

A file that says: "this public key belongs to www.example.com", signed by a **certificate authority**. Your system comes with a list of authorities it trusts. <Cite rfc={5280} section="3.2" /> The server also has the private half of the key, which it never sends to anyone. It only uses it to sign. <Cite rfc={9846} section="4.5.2" />

### What it does not hide

Someone on the network still sees which addresses talk to each other, when, and roughly how much. <Cite rfc={9846} section="F.3" /> The [name of the site](#code-server-name) is visible too, unless both sides support [Encrypted ClientHello](#code-encrypted-clienthello). <Cite rfc={9849} section="1" /> And a valid certificate only says **who** is on the other side, not whether they are honest.
