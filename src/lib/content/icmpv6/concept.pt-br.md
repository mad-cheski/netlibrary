<!-- source: 99e427e052aa -->

No IPv4, o ICMP serve mais para relatar problemas. No IPv6, a rede não funciona sem ele. O ICMPv6 tem dois trabalhos:

- **Relatar.** Um roteador ou host que descarta um pacote conta o motivo ao remetente, e o ping o usa para testar se um dispositivo responde. Esta parte é parecida com o ICMP do IPv4.
- **Neighbor Discovery** (descoberta de vizinhos). Os dispositivos do mesmo enlace a usam para achar roteadores, aprender o prefixo da rede, traduzir endereços em endereços MAC e perceber quando um vizinho desaparece.

O ICMPv6 viaja dentro de pacotes IPv6, identificado pelo próximo cabeçalho 58. Todo dispositivo IPv6 precisa implementá-lo por completo.

O Neighbor Discovery troca os broadcasts por multicast. Para procurar um endereço, um dispositivo escreve a um pequeno grupo do qual o dono do endereço faz parte, então os outros dispositivos normalmente não são incomodados.
