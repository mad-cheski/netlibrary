<!-- source: 4cc7ba60cdaa -->

O [IP](/pt-br/protocols/ipv4) pode perder pacotes, repeti-los ou entregá-los fora de ordem. O TCP esconde tudo isso. Um programa escreve bytes de um lado, e os mesmos bytes saem do outro lado, na mesma ordem.

Quatro mecanismos fazem isso funcionar:

- **Uma conexão.** Antes de qualquer dado, os dois lados combinam a conversa e escolhem os seus números iniciais.
- **Bytes numerados.** Cada byte tem um número. Quem recebe confirma o que chegou, e o remetente repete o que não foi confirmado.
- **Controle de fluxo.** Quem recebe diz quanto consegue receber, para que um remetente rápido não sobrecarregue um destino lento.
- **Controle de congestionamento.** O remetente começa devagar, acelera enquanto tudo vai bem e freia quando pacotes se perdem, para não sobrecarregar a rede.

O TCP leva um **stream** (fluxo contínuo) de bytes, não mensagens. Se um programa escreve duas vezes, o outro lado pode ler tudo de uma vez, ou em cinco pedaços. Programas que precisam de mensagens têm que marcar onde cada uma termina.

O preço é tempo e memória: abrir uma conexão leva uma ida e volta, e os dois lados precisam se lembrar dela. Quando isso é demais, existe o [UDP](/pt-br/protocols/udp).
