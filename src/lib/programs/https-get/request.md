Nothing here knows about TLS. That is the point of it: a program that works over TCP needs few changes.

```js [https_get.mjs] src=./https_get.mjs#L41-L45
```

As in the C program, a space or a line break in the path is refused, because it could add lines to the request.
