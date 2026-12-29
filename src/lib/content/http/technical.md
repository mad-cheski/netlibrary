<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Where a message ends

TCP has no messages, only bytes. The receiver of an HTTP/1.1 message finds the end like this, in this order: <Cite rfc={9112} section="6.3" />

1. Answers to HEAD, and answers with 1xx, [204](#code-no-content) or [304](#code-not-modified), never have content.
2. With `Transfer-Encoding: chunked`, each piece has its size in front, and a piece of size 0 is the last.
3. With `Content-Length`, that is the size.
4. A request with neither has no content. An answer with neither ends when the connection closes.

If two servers in a row disagree about where a request ends, an attacker can hide a second request inside the first. This is called **request smuggling**. A message with both headers is a warning sign and should be treated as an error. <Cite rfc={9112} section="6.3" /> <Cite rfc={9112} section="11.2" />

### Choosing the version

The browser does not try one after the other. It offers `h2` and `http/1.1` inside the TLS handshake, in the [ALPN extension](/protocols/tls#code-application-protocol), and the server picks one. <Cite rfc={7301} section="3.1" /> <Cite rfc={9113} section="3.2" /> HTTP/3 uses UDP, so it needs another way: the server announces it in an `Alt-Svc` header, and the browser can use it from then on. <Cite rfc={9114} section="3.1.1" /> The [HTTPS record](/protocols/dns#code-https-web-service) of DNS can say it even before the first connection. <Cite rfc={9460} section="7.1" />

### What changes between versions

|                          | HTTP/1.1                | HTTP/2                 | HTTP/3                    |
| ------------------------ | ----------------------- | ---------------------- | ------------------------- |
| Carried by               | TCP, with or without TLS | TCP, in browsers always with TLS | QUIC over UDP  |
| Format                   | Text                    | Binary frames          | Binary frames             |
| Answers on one connection | One at a time, in order | Many at the same time | Many at the same time     |
| Headers                  | Repeated every time     | Compressed with HPACK  | Compressed with QPACK     |
| Source                   | <Cite rfc={9112} section="9.3.2" /> | <Cite rfc={9113} section="1" /> <Cite rfc={7541} /> | <Cite rfc={9114} section="1.2" /> <Cite rfc={9114} section="4.2.1" /> |

In HTTP/2 and HTTP/3, the first line is gone. The method, the path and the site become headers with a colon in front, such as `:method` and `:authority`. <Cite rfc={9113} section="8.3.1" />

### Caching

| In `Cache-Control`   | Meaning                                              | Source                                    |
| -------------------- | ---------------------------------------------------- | ----------------------------------------- |
| `max-age=3600`       | Good for one hour without asking                     | <Cite rfc={9111} section="5.2.2.1" />     |
| `no-cache`           | Keep it, but **ask every time** before using it      | <Cite rfc={9111} section="5.2.2.4" />     |
| `no-store`           | Do not keep it                                       | <Cite rfc={9111} section="5.2.2.5" />     |
| `private`            | Only the browser may keep it, not a shared server    | <Cite rfc={9111} section="5.2.2.7" />     |

The names are a trap: `no-cache` does not forbid a copy. For something secret, use `no-store`. Even that is a request to the caches, not a guarantee. <Cite rfc={9111} section="5.2.2.5" />

### Security

- **Do not put secrets in the address.** It ends up in histories and logs, even with HTTPS. <Cite rfc={9110} section="17.9" />
- **Mark session cookies** as `Secure`, so that they only travel encrypted, and `HttpOnly`, so that scripts cannot read them. <Cite rfc={6265} section="4.1.2.5" /> <Cite rfc={6265} section="4.1.2.6" />
- **Send [Strict-Transport-Security](#code-strict-transport-security).** From then on the browser goes straight to HTTPS, so nobody can intercept the redirect. The very first visit is still not protected. <Cite rfc={6797} section="14.6" />
- **Early data can be repeated** by an attacker. Accept it only for [safe methods](#table-methods), or answer 425. <Cite rfc={8470} section="5.2" /> <Cite rfc={9846} section="8" />
