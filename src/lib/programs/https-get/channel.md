`connect()` from `node:tls` does two jobs: it opens a TCP connection, which is a `SOCK_STREAM` socket underneath, and does the [handshake](/protocols/tls#handshake) on it. The event `secureConnect` comes only if the certificate is right. If not, `once()` throws the error.

```js [https_get.mjs] src=./https_get.mjs#L1-L19
```

- **`servername`** travels in the first message, because one server can have many sites and must choose the right certificate. Without it, many servers end the handshake. The TLS page shows [how they read it](/protocols/tls#site-name).
- **`ALPNProtocols`** says that we speak HTTP/1.1. A client that offers `h2` as well can get HTTP/2, which is not text.
