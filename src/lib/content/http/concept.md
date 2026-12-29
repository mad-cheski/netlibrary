<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

HTTP is a conversation with a simple rule: **the client asks, the server answers.** <Cite rfc={9110} section="1.3" /> A request says what you want to do and with what. The answer starts with a number that says how it went.

The address has everything the client needs. In `https://www.example.com/hello.txt`: <Cite rfc={9110} section="4.2.2" />

- **https** means HTTP inside [TLS](/protocols/tls), on port 443. With `http` there is no encryption, and the port is 80. <Cite rfc={9110} section="4.2.1" />
- **www.example.com** is the server. [DNS](/protocols/dns) finds its address.
- **/hello.txt** is what you want from it.

### It has no memory

Each request stands on its own. The server does not have to remember the previous one. <Cite rfc={9110} section="1.1" /> That makes it easy to spread the work over many servers, but then how does a shop know what is in your cart? With **cookies**: the server gives the browser a small text, and the browser sends it back with every request. <Cite rfc={6265} section="3" />

### Copies everywhere

The fastest request is the one that is not made. Browsers and servers along the way keep copies of answers, and the server decides for how long. <Cite rfc={9111} section="1" /> <Cite rfc={9111} section="4.2" /> A large part of the headers exists only for this.
