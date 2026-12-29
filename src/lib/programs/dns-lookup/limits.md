- **Only IPv4.** For IPv6 addresses, the question needs type 28 (AAAA), and the data has 16 bytes.
- **Only short answers.** If the reply does not fit in 512 bytes, the server sets a [flag](/protocols/dns#size). This program then gives up, and a complete one would ask again over TCP.
- **It believes the server.** It does not check that each record belongs to the name, and does not verify signatures.

For everything else, use `getaddrinfo()`, as the [HTTP GET](/programs/http-get) program does.
