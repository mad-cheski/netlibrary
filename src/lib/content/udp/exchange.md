<script>
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="A DNS lookup. The reply swaps the two ports."
	cites={[{ rfc: 768, page: 1 }, { rfc: 1035, section: '4.2.1' }]}
	left="Client, port 50000"
	right="DNS server, port 53"
	steps={[
		{ from: 'left', message: 'From port 50000 to [port 53](#code-dns)', note: 'What is the address of example.com? The client picked port 50000, a [dynamic port](#code-dynamic-ports), for this question.' },
		{ from: 'right', message: 'From port 53 to port 50000', note: 'The answer. The port tells the client’s host which program is waiting for it.' }
	]}
/>

### One send, one receive

Each send creates one datagram, and each receive returns one. The boundaries between messages are kept, unlike in [TCP](/protocols/tcp#stream).

<Example title="Sending and receiving datagrams" beej={['sendtorecv', 'datagram']}>
{#snippet c()}

`sendto()` creates a datagram, and `recvfrom()` returns one. If your buffer is too small, the rest of the datagram is lost. On Linux, `MSG_TRUNC` makes the call return the real size, so you can notice. The test relies on it, so it is meant for Linux.

```c [udp_socket.c] src=./c/udp_socket.c
```

```c [udp_socket_test.c] src=./c/udp_socket_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra udp_socket_test.c -o udp_socket_test && ./udp_socket_test
```

It prints:

```text src=./c/udp_socket_test.out
```

Receiving zero bytes is not an error: it is a datagram without data.

{/snippet}
{#snippet js()}

Node.js gives each datagram to an event handler, always whole, so there is no buffer that can be too small.

```js [udp_socket.mjs] src=./js/udp_socket.mjs
```

```js [udp_socket_test.mjs] src=./js/udp_socket_test.mjs
```

Run the test:

```bash
node udp_socket_test.mjs
```

It prints:

```text src=./js/udp_socket_test.out
```

{/snippet}
</Example>
