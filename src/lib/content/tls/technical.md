<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Version numbers

| Where                                 | What TLS 1.3 writes there | Source                                      |
| ------------------------------------- | ------------------------- | ------------------------------------------- |
| Record header                         | 0x0303, meaning TLS 1.2. In the first message often 0x0301 | <Cite rfc={9846} section="5.1" />           |
| Version field of the ClientHello      | 0x0303, meaning TLS 1.2   | <Cite rfc={9846} section="4.2.2" />         |
| Supported versions extension          | 0x0304, the real one      | <Cite rfc={9846} section="4.3.1" />         |

This looks like a mistake, but it is on purpose. Many devices refused connections with a number they did not know, so TLS 1.3 dresses up as TLS 1.2. <Cite rfc={9846} section="E.4" /> When you analyze traffic, only the extension tells the truth.

### Limits

| Limit                            | Value                            | Source                                |
| -------------------------------- | -------------------------------- | ------------------------------------- |
| Content of one record            | 16,384 bytes                     | <Cite rfc={9846} section="5.1" />     |
| Encrypted part of a record       | 16,640 bytes                     | <Cite rfc={9846} section="5.2" />     |
| Lifetime of a ticket             | 7 days                           | <Cite rfc={9846} section="4.7.1" />   |
| Records with one AES-GCM key     | About 24 million full ones       | <Cite rfc={9846} section="5.5" />     |

### Names in certificates

A certificate can list several names. A star replaces exactly one part: `*.example.com` covers `www.example.com`, but not `a.b.example.com`. <Cite rfc={9525} section="6.3" /> The old field called Common Name must no longer be used for this. A certificate that has the name only there is refused. <Cite rfc={9525} section="2" />

### Closing

TLS has its own goodbye, the [close_notify](#code-close-notify) alert. Without it, a program cannot tell whether the other side finished or someone cut the TCP connection in the middle of a file. <Cite rfc={9846} section="6.1" />

### TLS over UDP

[QUIC](/protocols/http#code-http-3), the transport of HTTP/3, uses the same TLS 1.3 handshake, but not the records. It encrypts its own packets with the keys that the handshake gives. <Cite rfc={9001} section="3" />
