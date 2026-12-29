<script>
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Your device asks one question and gets one answer. All the work happens at the resolver.

<SequenceDiagram
	caption="A lookup, seen from your device. RD and RA are [flags](#table-flags) of the header."
	cites={[{ rfc: 1034, section: '4.3.1' }, { rfc: 1034, section: '5.3.1' }]}
	left="Your device"
	right="Resolver"
	steps={[
		{ from: 'left', message: 'www.example.com, [type A](#code-a)?', note: 'Which IPv4 address does it have? [RD](#code-rd-recursion-desired) is set: please find the full answer.' },
		{ from: 'right', message: '192.0.2.80, valid for 300 seconds', note: 'Code [NOERROR](#code-noerror). [RA](#code-ra-recursion-available) is set: this server does full lookups.' }
	]}
/>

### Asking from a program

One name can have several addresses, of both versions of IP. Try them in the order you receive them until one connects.

<Example title="Looking up a name" beej={['getaddrinfoprepare-to-launch', 'getaddrinfoman']}>
{#snippet c()}

```c [lookup.c] src=./c/lookup.c
```

```c [lookup_test.c] src=./c/lookup_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra lookup_test.c -o lookup_test && ./lookup_test
```

It prints:

```text src=./c/lookup_test.out
```

The test uses addresses instead of names, so it gives the same result without a network. With a real name, the call can block for several seconds. Keep it away from the thread that draws your interface.

A normal program does not build DNS messages. It calls `getaddrinfo()`, which also looks at local files and at the system settings.

| Function or header    | What it is for                                                              |
| --------------------- | --------------------------------------------------------------------------- |
| `getaddrinfo()`       | In `<netdb.h>`. From name to addresses. The right choice for almost everyone |
| `getnameinfo()`       | In `<netdb.h>`. From address to name                                        |
| `gethostbyname()`     | Obsolete. Do not use it in new code                                         |
| `res_query()`         | In `<resolv.h>`. Returns the raw reply, for types such as MX and TXT        |
| `<arpa/nameser.h>`    | Constants such as `ns_t_a`, `ns_t_mx` and `ns_r_nxdomain`                   |

{/snippet}
{#snippet js()}

`lookup()` asks the operating system, like `getaddrinfo()` in C. It does not block the program. For other types of record, such as MX and TXT, the same module has `resolveMx()` and `resolveTxt()`, which ask a DNS server directly.

The test uses addresses instead of names, so it gives the same result without a network.

```js [lookup.mjs] src=./js/lookup.mjs
```

```js [lookup_test.mjs] src=./js/lookup_test.mjs
```

Run the test:

```bash
node lookup_test.mjs
```

It prints:

```text src=./js/lookup_test.out
```

{/snippet}
</Example>
