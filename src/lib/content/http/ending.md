<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

TCP has no messages, only bytes. The receiver of an HTTP/1.1 message finds the end like this, in this order: <Cite rfc={9112} section="6.3" />

1. Answers to HEAD, and answers with 1xx, [204](#code-no-content) or [304](#code-not-modified), never have content.
2. With `Transfer-Encoding: chunked`, each piece has its size in front, and a piece of size 0 is the last.
3. With `Content-Length`, that is the size.
4. A request with neither has no content. An answer with neither ends when the connection closes.

If two servers in a row disagree about where a request ends, an attacker can hide a second request inside the first. This is called **request smuggling**. A message with both headers is a warning sign and should be treated as an error. <Cite rfc={9112} section="6.3" /> <Cite rfc={9112} section="11.2" />

<Example title="Reading a response" beej={['sonofdataencap']}>
{#snippet c()}

The answer arrives in pieces, so first wait for the empty line. The size then comes from the other side: do not trust it until you have checked every digit. If the headers can be read in two ways, this function gives no size at all, because request smuggling lives on that doubt.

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

Set your own limit for the size of the headers. Without one, a server that never sends the empty line makes your program use more and more memory.

{/snippet}
</Example>

<Example title="Joining the chunks">
{#snippet c()}

The size of each chunk is in hexadecimal. A very long number must not overflow into a small one.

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

{/snippet}
</Example>
