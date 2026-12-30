<!-- source: c4103c3206bd -->

O TCP entrega um [stream de bytes](/pt-br/protocols/tcp#stream), não mensagens. Um `recv()` pode devolver meia linha ou a página inteira. Este programa não se importa, porque mostra cada pedaço à medida que chega.

```c [http_get.c] src=./http_get.c#L70-L79
```

Há três resultados possíveis: mais que zero são dados, zero significa que o servidor [fechou o lado dele](/pt-br/protocols/tcp#closing), e menos que zero é um erro.
