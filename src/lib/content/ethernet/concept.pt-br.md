<!-- source: 0292ec633eca -->

A Ethernet resolve um problema local: vários dispositivos dividem uma rede, e cada pedaço de dados precisa chegar ao dispositivo certo. Os dados viajam em unidades chamadas **quadros** (em inglês, *frames*). Cada quadro começa com o endereço de quem recebe, depois vem o endereço de quem envia e depois um número que diz o que há dentro.

Os endereços são **endereços MAC**, números de 48 bits normalmente escritos como seis pares de dígitos hexadecimais. A primeira parte de um endereço global é um prefixo que o IEEE atribui a uma organização. A organização escolhe o resto.

Um quadro nunca sai da sua rede local. Para chegar a um dispositivo em outro lugar, o host envia o quadro a um roteador, que tira o pacote de dentro e o coloca em um quadro novo para a próxima rede. Mover pacotes entre redes é o trabalho do [IPv4](/pt-br/protocols/ipv4).
