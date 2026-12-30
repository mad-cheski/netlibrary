<!-- source: e074e718d8f5 -->

- **Um cliente por vez.** Enquanto o servidor conversa com um, os outros esperam na fila do `listen()`. Um servidor de verdade observa muitos sockets ao mesmo tempo, com `poll()`, ou usa threads.
- **Só linhas curtas.** Uma linha com mais de 1022 caracteres viaja em partes, e `echo:` aparece no meio dela.
- **Sem limite de tempo.** Um cliente que se conecta e não diz nada bloqueia todos os outros.
- **Sem mensagens.** Para enviar mais do que bytes, você precisa dizer onde cada mensagem termina, com um tamanho na frente ou uma marca no fim. O HTTP [usa os dois](/pt-br/protocols/http#ending).
