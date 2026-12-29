The request is checked first, before anything goes out. `pipeline()` then moves the answer to the screen, piece by piece, until the server closes the connection. Every error, from the certificate to the network, ends in the same `catch`.

```js [https_get.mjs] src=./https_get.mjs#L47-L62
```
