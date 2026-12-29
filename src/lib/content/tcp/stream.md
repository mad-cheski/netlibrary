<script>
	import Example from '#lib/components/Example.svelte';
</script>

Every byte has a number. The [sequence number](#field-sequence) says where the data of a segment belongs, and the [acknowledgment number](#field-acknowledgment) says which byte the receiver expects next.

### Bytes, not messages

TCP delivers a stream, so one read returns the bytes that happen to be there, not a whole message. This is the mistake almost everyone makes once. Keep reading until you have what you need.

In a real protocol, send the length of each message first, or end it with a character that cannot appear inside.

<Example title="Reading an exact number of bytes" beej={['sendrecv', 'sendall']}>
{#snippet c()}

`recv()` returns what has arrived so far, and `send()` can accept only part of the data. Both need a loop.

```c [tcp_socket.c] src=./c/tcp_socket.c
```

```c [tcp_socket_test.c] src=./c/tcp_socket_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tcp_socket_test.c -o tcp_socket_test && ./tcp_socket_test
```

It prints:

```text src=./c/tcp_socket_test.out
```

`MSG_NOSIGNAL` does not exist on every system. Where it is missing, look for the socket option `SO_NOSIGPIPE`, or ignore the signal `SIGPIPE`.

{/snippet}
{#snippet js()}

Node.js hands over the data in chunks of any size. The class below keeps what is left of a chunk for the next read. There is no loop for sending, because `socket.write()` keeps the rest and sends it later.

```js [tcp_socket.mjs] src=./js/tcp_socket.mjs
```

```js [tcp_socket_test.mjs] src=./js/tcp_socket_test.mjs
```

Run the test:

```bash
node tcp_socket_test.mjs
```

It prints:

```text src=./js/tcp_socket_test.out
```

{/snippet}
</Example>

### When the numbers run out

There are 2³² numbers, about 4.3 billion, and after the last one comes zero again. A comparison between two of them must take that into account.

<Example title="Comparing sequence numbers">
{#snippet c()}

`a < b` is wrong when the numbers wrap around. Subtract them instead.

```c [tcp_sequence.c] src=./c/tcp_sequence.c
```

```c [tcp_sequence_test.c] src=./c/tcp_sequence_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tcp_sequence_test.c -o tcp_sequence_test && ./tcp_sequence_test
```

It prints:

```text src=./c/tcp_sequence_test.out
```

{/snippet}
</Example>
