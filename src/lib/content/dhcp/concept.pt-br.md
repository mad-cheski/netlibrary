<!-- source: a912898eef10 -->

Um dispositivo que entra em uma rede não sabe nada sobre ela. Para se comunicar, precisa de um endereço, da máscara de sub-rede, do endereço do roteador e de um servidor [DNS](/pt-br/protocols/dns). Um **servidor DHCP** entrega tudo isso em uma só conversa. Em casa, o servidor normalmente fica dentro do roteador.

O endereço não é dado, e sim emprestado. O empréstimo se chama **concessão** (em inglês, *lease*) e tem duração fixa. Um dispositivo que continua conectado a renova várias vezes. Quando um dispositivo vai embora sem avisar, o endereço dele fica livre assim que a concessão termina.

Há um enigma aqui: como pedir um endereço sem ter um? O dispositivo envia a pergunta de 0.0.0.0 para 255.255.255.255, um broadcast que todos os dispositivos da rede local recebem.

O IPv6 funciona de outro jeito. Os dispositivos podem montar o próprio endereço a partir do que o roteador anuncia, como mostra a [página do IPv6](/pt-br/protocols/ipv6#autoconfiguration). Também existe um DHCP para IPv6, mas é um protocolo separado, com suas próprias mensagens e portas.
