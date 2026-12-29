<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import PathDiagram from '#lib/components/PathDiagram.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

You have never heard of this server, but your system knows a few authorities. The server sends every certificate between its own and one of them, and the browser checks each signature.

<PathDiagram
	caption="A chain of certificates. Each one vouches for the next."
	cites={[{ rfc: 5280, section: '3.2' }, { rfc: 5280, section: '6.1' }]}
	devices={[
		{ name: 'Root certificate', note: 'Already in your system or browser' },
		{ name: 'Intermediate certificate', note: 'Sent by the server' },
		{ name: 'Certificate of www.example.com', note: 'Sent by the server' }
	]}
	links={[
		{ rows: [{ label: 'The root signs', value: 'the intermediate' }] },
		{ rows: [{ label: 'The intermediate signs', value: 'www.example.com' }] }
	]}
/>

The browser accepts it only if **all** of this is true:

- every signature in the chain is right, up to a root it trusts <Cite rfc={5280} section="6.1.3" />
- today is inside the dates of every certificate <Cite rfc={5280} section="6.1" />
- the name in the certificate is the name you asked for <Cite rfc={9525} section="6.3" />

### Names in certificates

A certificate can list several names. A star replaces exactly one part: `*.example.com` covers `www.example.com`, but not `a.b.example.com`. <Cite rfc={9525} section="6.3" /> The old field called Common Name must no longer be used for this. A certificate that has the name only there is refused. <Cite rfc={9525} section="2" />

### When the certificate is wrong

<SequenceDiagram
	caption="The client ends the connection before it sends any data. Browsers show a warning page."
	cites={[{ rfc: 9846, section: '6.2' }, { rfc: 9846, section: 'C.2' }]}
	left="Browser"
	right="Server"
	steps={[
		{ from: 'left', message: '[ClientHello](#code-clienthello): I want www.example.com', note: 'The same start as always.' },
		{ from: 'right', message: '[Certificate](#code-certificate), signed by itself', note: 'A test server, or an attacker in the middle. They look the same.' },
		{ from: 'left', message: 'Alert 48: [unknown_ca](#code-unknown-ca)', note: 'No trusted root vouches for it.' }
	]}
/>

### Use a library

Never write the encryption yourself. Use a library, and learn from the examples below what it does for you.

| Library or tool          | What it is for                                                       |
| ------------------------ | -------------------------------------------------------------------- |
| OpenSSL                  | The most common one. Present in almost every Linux system            |
| BoringSSL, LibreSSL      | Began as copies of OpenSSL, with a similar interface                 |
| mbed TLS, wolfSSL        | Small, for microcontrollers                                          |
| libcurl                  | If all you need is HTTPS, it does everything, including TLS          |
| `openssl s_client`       | Connects from the terminal and shows the certificates and the cipher |

<Example title="A client that checks the certificate" beej={['a-simple-stream-client']}>
{#snippet c()}

Three lines make the difference between encrypted and secure: the one that loads the roots your system trusts, the one that sets the expected name, and `SSL_VERIFY_PEER`. The name sent to the server is not one of them. It only helps the server choose the right certificate. In OpenSSL a client **does not check the certificate** unless you ask, and everything seems to work without it. <Cite rfc={9846} section="C.2" />

```c [https_get.c] src=./c/https_get.c
```

The end matters too. The program reports an error if the connection closes without [close_notify](#code-close-notify), because part of the answer could be missing. <Cite rfc={9846} section="6.1" />

Compile and run it:

```bash
cc -std=c17 -Wall -Wextra https_get.c -o https_get -lssl -lcrypto && ./https_get example.com
```

To see it fail, use a site with a certificate that is out of date, such as `expired.badssl.com`.

{/snippet}
{#snippet js()}

Node.js checks the certificate and the name by default. Never set `rejectUnauthorized: false` to make an error go away: it turns off exactly this check.

```js [https_get.mjs] src=./js/https_get.mjs
```

The test creates two certificates with the `openssl` command and shows what the program refuses:

```js [https_get_test.mjs] src=./js/https_get_test.mjs
```

Run the test:

```bash
node https_get_test.mjs
```

It prints:

```text src=./js/https_get_test.out
```

{/snippet}
</Example>
