<!-- source: c692c3c00124 -->

O IPv6 é o sucessor do [IPv4](/pt-br/protocols/ipv4), e a ideia básica é a mesma: cada pacote leva um endereço de origem e um de destino, e os roteadores o passam adiante até ele chegar.

A mudança visível é o endereço. Ele cresce de 32 para 128 bits, o bastante para cada dispositivo ter o seu. O resto do projeto também mudou, principalmente para dar menos trabalho aos roteadores:

| Topic | IPv4 | IPv6 |
| ----------------------------- | ----------------------- | --------------------------- |
| Tamanho do cabeçalho | 20 a 60 bytes | Sempre 40 bytes |
| Extras | Opções no cabeçalho | Cabeçalhos de extensão separados |
| Quem pode dividir um pacote | Remetente e roteadores | Só o remetente |
| Checksum do cabeçalho | Atualizado por cada roteador | Não tem |
| Alcançar todos no enlace | Broadcast | Multicast |
| Descobrir um endereço MAC | [ARP](/pt-br/protocols/arp) | [Neighbor Discovery](/pt-br/protocols/icmpv6) |

Uma interface normalmente tem **vários endereços** ao mesmo tempo. Um é sempre link-local, começa com fe80 e só funciona naquele enlace. Outros vão mais longe.

Um dispositivo também pode **se configurar sozinho**. Ele escuta o prefixo de rede que o roteador anuncia e acrescenta um identificador próprio.

IPv4 e IPv6 são protocolos diferentes, e um não consegue ler os pacotes do outro. Na Ethernet eles têm até EtherTypes diferentes: o IPv6 usa 0x86DD.
