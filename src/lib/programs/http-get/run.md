This is the whole file:

```c [http_get.c] src=./http_get.c
```

Compile it and ask for a page:

```bash
cc -std=c17 -Wall -Wextra http_get.c -o http_get && ./http_get example.com
```

This is the answer of a small server on the same computer:

```text src=./session.txt
```

Some things to try:

- **`./http_get example.com /nothing`** asks for a page that does not exist. Look at the first line.
- **`./http_get google.com`** answers with a [redirect](/protocols/http#codes). A browser would follow it.
- **`curl -v http://example.com`** shows what a complete client sends. Add those headers to yours.
