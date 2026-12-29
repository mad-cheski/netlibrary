<script>
	import Example from '#lib/components/Example.svelte';
</script>

Reading the name is how a proxy sends each connection to the right server without decrypting anything. The name is in the first message, and it is not encrypted, unless both sides use [Encrypted ClientHello](#code-encrypted-clienthello).

<Example title="Finding the name of the site">
{#snippet c()}

Every part has its own length, and an attacker controls all of them. Here all reading goes through `take()`, which is the only function that moves the pointer and never leaves the block.

```c [tls_server_name.c] src=./c/tls_server_name.c
```

```c [tls_server_name_test.c] src=./c/tls_server_name_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tls_server_name_test.c -o tls_server_name_test && ./tls_server_name_test
```

It prints:

```text src=./c/tls_server_name_test.out
```

A ClientHello can be split over more than one record. A real proxy joins the pieces before it calls this function.

{/snippet}
</Example>
