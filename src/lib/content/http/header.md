<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Reading a frame

<Example title="Reading an HTTP/2 frame" beej={['sonofdataencap']}>
{#snippet c()}

The length has 24 bits, a size that C does not have.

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

{/snippet}
</Example>
