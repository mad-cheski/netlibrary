The request is plain text. The first line says what you want, `Host` says from which site, and an empty line marks the end. Every line ends with `\r\n`.

```c [http_get.c] src=./http_get.c#L41-L55
```

`Connection: close` keeps the program simple: the server closes the connection after the page, so the end of the data is the end of the answer. The check at the top matters when the path comes from somebody else. With a line break in it, they could [add a request of their own](/protocols/http#messages).
