<!-- source: 05cf95242d5d -->

Um host sabe o endereço IPv4 que quer alcançar, mas a [Ethernet](/pt-br/protocols/ethernet) só entrega para endereços MAC. O ARP liga os dois: ele pergunta à rede local quem é o dono de um endereço IPv4, e o dono responde com o seu endereço MAC.

A pergunta é um broadcast, porque o remetente ainda não sabe a quem perguntar. A resposta vai direto para o dispositivo que perguntou. Os dois lados guardam o que aprenderam em uma tabela, o **cache ARP**, para que o próximo pacote possa sair na hora.

O ARP só funciona dentro de uma rede local. Quando o destino está em outra rede, o host usa o ARP para achar o endereço MAC do seu roteador e envia o quadro para lá.
