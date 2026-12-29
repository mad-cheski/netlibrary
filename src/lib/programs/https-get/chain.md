The certificate of the site is signed by an authority, which has a certificate signed by another one, and so on. Each object points to its issuer, so a loop can follow the [chain](/protocols/tls#certificate).

```js [https_get.mjs] src=./https_get.mjs#L21-L30
```

The loop stops when there is no issuer, or when it sees a certificate again, because a root signs itself. The list comes mostly from what the server sent, and may differ from the path that Node.js checked. For `example.com`, the last line below is not the root that your computer trusts, but a copy of it signed by an older authority, for old computers.
