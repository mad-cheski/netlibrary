<!-- source: b21728e25b38 -->

Este é o arquivo inteiro:

```c [http_get.c] src=./http_get.c
```

Compile-o e peça uma página:

```bash
cc -std=c17 -Wall -Wextra http_get.c -o http_get && ./http_get example.com
```

Esta é a resposta de um servidor pequeno no mesmo computador:

```text src=./session.txt
```

Algumas coisas para testar:

- **`./http_get example.com /nothing`** pede uma página que não existe. Veja a primeira linha.
- **`./http_get google.com`** responde com um [redirecionamento](/pt-br/protocols/http#codes). Um navegador o seguiria.
- **`curl -v http://example.com`** mostra o que um cliente completo envia. Acrescente esses cabeçalhos ao seu.
