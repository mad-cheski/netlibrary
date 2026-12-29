<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import TextMessageDiagram from '#lib/components/TextMessageDiagram.svelte';
</script>

### A request

In HTTP/1.1, a message is text that you can read. Every line ends with two invisible bytes, CR and LF.

<TextMessageDiagram
	caption="The request of the diagram above. 50 bytes, with the two at the end of each line."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9112, section: '3' }]}
	lines={[
		{ text: 'GET /hello.txt HTTP/1.1', note: 'The [method](#table-methods), the path and the version.' },
		{ text: 'Host: www.example.com', note: 'The [site](#code-host). One server can have many.' },
		{ note: 'End of the headers. Without it, the server keeps waiting.' }
	]}
/>

The danger is in the values. If a path or a host name comes from a user and contains a line break, that user can add headers or even a second request. <Cite rfc={9112} section="11.1" />

<Example title="Writing a request" beej={['a-simple-stream-client']}>
{#snippet c()}

```c [http_request.c] src=./c/http_request.c
```

```c [http_request_test.c] src=./c/http_request_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra http_request_test.c -o http_request_test && ./http_request_test
```

It prints:

```text src=./c/http_request_test.out
```

{/snippet}
</Example>

### The answer

<TextMessageDiagram
	caption="The structure is the same. Only the first line is different."
	cites={[{ rfc: 9112, section: '2.1' }, { rfc: 9112, section: '4' }, { rfc: 9110, section: '3.9' }]}
	lines={[
		{ text: 'HTTP/1.1 200 OK', note: 'The version and the [status code](#table-status-codes). Programs read the number and ignore the text.' },
		{ text: 'Content-Type: text/plain', note: 'The [format](#code-content-type) of the content.' },
		{ text: 'Content-Length: 14', note: 'The [size](#code-content-length) of the content. This is how the client knows where it ends.' },
		{ text: 'ETag: "v1"', note: 'The [version](#code-etag) of the content, for the next time.' },
		{ note: 'End of the headers. The content follows.' },
		{ text: 'Hello, world!', note: 'The content. 13 characters and a line break.' }
	]}
/>

### Use a library

C has no HTTP in its standard library. For real programs, use a library that already deals with redirects, proxies, compression and all versions.

| Library or tool      | What it is for                                                          |
| -------------------- | ----------------------------------------------------------------------- |
| libcurl              | The usual client, with HTTP/1.1, 2 and 3, and TLS                       |
| nghttp2              | HTTP/2 frames and streams. Used inside libcurl                          |
| nghttp3              | HTTP/3, together with a QUIC library                                    |
| llhttp               | The HTTP/1.1 parser of Node.js                                          |
| `curl -v`            | Shows the headers of both sides in the terminal                         |

A client that sends a request over TLS is on the [TLS page](/protocols/tls#certificate). The examples on this page are about the messages.
