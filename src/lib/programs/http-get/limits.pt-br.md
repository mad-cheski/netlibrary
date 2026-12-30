<!-- source: a18a9a5209f4 -->

- **O fim é um palpite.** Se a conexão cai no meio, pode faltar uma parte da página sem nenhum aviso. Um cliente de verdade compara o tamanho com `Content-Length`. A página do HTTP mostra [como encontrar o fim de uma mensagem](/pt-br/protocols/http#ending).
- **Os pedaços não são juntados.** Muitos servidores enviam a página em pedaços com o tamanho na frente, então você vai ver linhas como `22f` no meio do texto.
- **Sem limite de tempo.** `connect()` pode esperar dois minutos, e se o servidor aceita e depois não diz nada, `recv()` espera para sempre.
- **Nada é criptografado.** Todos no caminho conseguem ler. O programa [HTTPS GET](/pt-br/programs/https-get) resolve isso.
