<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Limits

| Limit                            | Value                            | Source                                |
| -------------------------------- | -------------------------------- | ------------------------------------- |
| Content of one record            | 16,384 bytes                     | <Cite rfc={9846} section="5.1" />     |
| Encrypted part of a record       | 16,640 bytes                     | <Cite rfc={9846} section="5.2" />     |
| Lifetime of a ticket             | 7 days                           | <Cite rfc={9846} section="4.7.1" />   |
| Records with one AES-GCM key     | About 24 million full ones       | <Cite rfc={9846} section="5.5" />     |

### Reading a record

TCP delivers bytes, not records. One read can return half a record or three at once.

<Example title="Splitting the stream into records" beej={['sonofdataencap']}>
{#snippet c()}

```c [tls_record.c] src=./c/tls_record.c
```

```c [tls_record_test.c] src=./c/tls_record_test.c
```

Compile and run the test:

```bash
cc -std=c17 -Wall -Wextra tls_record_test.c -o tls_record_test && ./tls_record_test
```

It prints:

```text src=./c/tls_record_test.out
```

The last check in the test is a classic. If you open `https://` on a port that speaks plain HTTP, the client tries to read `HTTP/` as a record. OpenSSL then reports "wrong version number", which has little to do with versions.

{/snippet}
</Example>
