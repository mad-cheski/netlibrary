<!-- source: 0039104fdc32 -->

`accept()` espera até um cliente chegar e devolve um **socket novo** para ele. O primeiro socket continua esperando por outros. É assim que uma porta pode atender muitos clientes: cada conexão tem um socket só seu.

```c [echo_server.c] src=./echo_server.c#L58-L86
```

Ele também diz quem chegou. O cliente não escolheu uma porta, então o sistema lhe deu uma livre.
