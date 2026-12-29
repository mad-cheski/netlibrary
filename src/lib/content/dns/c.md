<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### In the system headers

A normal program does not build DNS messages. It calls `getaddrinfo()`, which also looks at local files and at the system settings.

| Function or header    | What it is for                                                              |
| --------------------- | --------------------------------------------------------------------------- |
| `getaddrinfo()`       | In `<netdb.h>`. From name to addresses. The right choice for almost everyone |
| `getnameinfo()`       | In `<netdb.h>`. From address to name                                        |
| `gethostbyname()`     | Obsolete. Do not use it in new code                                         |
| `res_query()`         | In `<resolv.h>`. Returns the raw reply, for types such as MX and TXT        |
| `<arpa/nameser.h>`    | Constants such as `ns_t_a`, `ns_t_mx` and `ns_r_nxdomain`                   |

### Looking up a name

One name can have several addresses, of both versions of IP. Try them in the order you receive them until one connects.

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

### Building a question

The length in front of each part takes the place of the dots. <Cite rfc={1035} section="4.1.2" />

```c [dns_query.c] src=./c/dns_query.c
```

```c [dns_query_test.c] src=./c/dns_query_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dns_query_test.c -o dns_query_test && ./dns_query_test
```

It prints:

```text src=./c/dns_query_test.out
```

The ID must be impossible to guess. Take it from the system with `getrandom()` or `arc4random()`, never from `rand()` or a counter. <Cite rfc={5452} section="9.2" />

### Reading a name

Pointers are the classic trap of DNS parsers. A message can contain a pointer to itself, and a careless loop never ends. In this function, every pointer must lead further back than the one before. <Cite rfc={1035} section="4.1.4" />

```c [dns_name.c] src=./c/dns_name.c
```

```c [dns_name_test.c] src=./c/dns_name_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dns_name_test.c -o dns_name_test && ./dns_name_test
```

It prints:

```text src=./c/dns_name_test.out
```

### Reading the answer

To skip a name, there is no need to follow the pointer: it is always the end of the name. <Cite rfc={1035} section="4.1.4" />

```c [dns_answer.c] src=./c/dns_answer.c
```

```c [dns_answer_test.c] src=./c/dns_answer_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra dns_answer_test.c -o dns_answer_test && ./dns_answer_test
```

It prints:

```text src=./c/dns_answer_test.out
```

Before you trust a reply, also check that it came from the server you asked and repeats your question. <Cite rfc={5452} section="9.1" /> This example accepts every address in the answer. A complete resolver also checks that each record belongs to the name you asked for, or to a name its aliases lead to.
