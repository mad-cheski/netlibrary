<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Never write the encryption yourself. Use a library, and learn from the examples below what it does for you.

### Options

| Library or tool          | What it is for                                                       |
| ------------------------ | -------------------------------------------------------------------- |
| OpenSSL                  | The most common one. Present in almost every Linux system            |
| BoringSSL, LibreSSL      | Began as copies of OpenSSL, with a similar interface                 |
| mbed TLS, wolfSSL        | Small, for microcontrollers                                          |
| libcurl                  | If all you need is HTTPS, it does everything, including TLS          |
| `openssl s_client`       | Connects from the terminal and shows the certificates and the cipher |

### A client that checks the certificate

Three lines make the difference between encrypted and secure: the one that loads the roots your system trusts, the one that sets the expected name, and `SSL_VERIFY_PEER`. The name sent to the server is not one of them. It only helps the server choose the right certificate. In OpenSSL a client **does not check the certificate** unless you ask, and everything seems to work without it. <Cite rfc={9846} section="C.2" /> <Cite rfc={9525} section="6" />

```c [https_get.c] src=./c/https_get.c
```

The end matters too. The program reports an error if the connection closes without [close_notify](#code-close-notify), because part of the answer could be missing. <Cite rfc={9846} section="6.1" />

Compile and run it:

```bash
cc -std=c17 -Wall -Wextra https_get.c -o https_get -lssl -lcrypto && ./https_get example.com
```

To see it fail, use a site with a certificate that is out of date, such as `expired.badssl.com`.

### Reading a record

TCP delivers bytes, not records. One read can return half a record or three at once. <Cite rfc={9846} section="5.1" />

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

### Finding the name of the site

This is how a proxy sends each connection to the right server without decrypting anything. The name is in the first message, and it is not encrypted, unless both sides use [Encrypted ClientHello](#code-encrypted-clienthello). <Cite rfc={6066} section="3" /> <Cite rfc={9849} section="1" />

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

A ClientHello can be split over more than one record. A real proxy joins the pieces before it calls this function. <Cite rfc={9846} section="5.1" />
