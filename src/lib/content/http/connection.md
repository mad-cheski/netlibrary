<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
</script>

Before the request can leave, other protocols have to do their part. On a first visit, each one usually costs a trip to the other side and back.

<EncapsulationDiagram
	timeline
	caption="The first request to a new site over HTTPS. Not to scale."
	cites={[{ rfc: 9110, section: '4.3.2' }, { rfc: 9293, section: '3.5' }, { rfc: 9846, section: '2' }]}
	parts={[
		{ label: 'DNS', size: '1 round trip', layer: 'application' },
		{ label: 'TCP', size: '1 round trip', layer: 'transport' },
		{ label: 'TLS', size: '1 round trip', layer: 'application' },
		{ label: 'HTTP', size: '1 round trip, then the content', layer: 'application', grow: 1.6 }
	]}
/>

- **[DNS](/protocols/dns):** which address does www.example.com have? More trips if the resolver does not know.
- **[TCP](/protocols/tcp#opening):** the three-way handshake opens the connection.
- **[TLS](/protocols/tls#handshake):** keys and certificate.
- **HTTP:** finally, the request.

The next request to the same site skips the first three, because the connection stays open.

### Choosing the version

The browser does not try one after the other. It offers `h2` and `http/1.1` inside the TLS handshake, in the [ALPN extension](/protocols/tls#code-application-protocol), and the server picks one. HTTP/3 uses UDP, so it needs another way: the server announces it in an `Alt-Svc` header, and the browser can use it from then on. <Cite rfc={9114} section="3.1.1" /> The [HTTPS record](/protocols/dns#code-https-web-service) of DNS can say it even before the first connection.
