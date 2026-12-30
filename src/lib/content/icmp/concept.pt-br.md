<!-- source: fb8a71c04c1a -->

O [IPv4](/pt-br/protocols/ipv4) envia pacotes sem saber se eles chegam. Quando um roteador ou um host precisa descartar um, é pelo ICMP que ele conta ao remetente o que aconteceu. O ICMP dá um retorno, mas não torna o IPv4 confiável: alguns pacotes ainda desaparecem sem nenhum aviso.

As mensagens se dividem em dois grupos.

- **Erros** relatam um problema com um pacote específico, como um destino inalcançável.
- **Consultas** fazem uma pergunta e esperam uma resposta. O echo request, usado pelo ping, é a mais conhecida.

Uma mensagem de erro inclui o cabeçalho e pelo menos os primeiros 8 bytes de dados do pacote que a causou. Isso basta para o remetente saber qual programa enviou o pacote.
