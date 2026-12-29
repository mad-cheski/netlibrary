<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

C has no HTTP in its standard library. For real programs, use a library that already deals with redirects, proxies, compression and all versions.

### Options

| Library or tool      | What it is for                                                          |
| -------------------- | ----------------------------------------------------------------------- |
| libcurl              | The usual client, with HTTP/1.1, 2 and 3, and TLS                       |
| nghttp2              | HTTP/2 frames and streams. Used inside libcurl                          |
| nghttp3              | HTTP/3, together with a QUIC library                                    |
| llhttp               | The HTTP/1.1 parser of Node.js                                          |
| `curl -v`            | Shows the headers of both sides in the terminal                         |

A client that sends a request over TLS is on the [TLS page](/protocols/tls#c). The examples below are about the messages.

### Writing a request

The danger is in the values. If a path or a host name comes from a user and contains a line break, that user can add headers or even a second request. <Cite rfc={9112} section="11.1" />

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

### Reading a response

The answer arrives in pieces, so first wait for the empty line. The size then comes from the other side: do not trust it until you have checked every digit. If the headers can be read in two ways, this function gives no size at all, because request smuggling lives on that doubt. <Cite rfc={9112} section="6.3" />

```c [http_response.c] src=./c/http_response.c
```

```c [http_response_test.c] src=./c/http_response_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra http_response_test.c -o http_response_test && ./http_response_test
```

It prints:

```text src=./c/http_response_test.out
```

Set your own limit for the size of the headers. Without one, a server that never sends the empty line makes your program use more and more memory. <Cite rfc={9110} section="5.4" />

### Joining the chunks

The size of each chunk is in hexadecimal. A very long number must not overflow into a small one. <Cite rfc={9112} section="7.1" />

```c [http_chunked.c] src=./c/http_chunked.c
```

```c [http_chunked_test.c] src=./c/http_chunked_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra http_chunked_test.c -o http_chunked_test && ./http_chunked_test
```

It prints:

```text src=./c/http_chunked_test.out
```

This function starts from the beginning every time. That is simple and good enough for small answers. For large downloads, remember where you stopped.

### Reading an HTTP/2 frame

The length has 24 bits, a size that C does not have. <Cite rfc={9113} section="4.1" />

```c [http2_frame.c] src=./c/http2_frame.c
```

```c [http2_frame_test.c] src=./c/http2_frame_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra http2_frame_test.c -o http2_frame_test && ./http2_frame_test
```

It prints:

```text src=./c/http2_frame_test.out
```

Before you reserve memory for the payload, compare the length with the limit you announced. If it is larger, the RFC tells you to end the connection or the stream with `FRAME_SIZE_ERROR`. <Cite rfc={9113} section="4.2" />
