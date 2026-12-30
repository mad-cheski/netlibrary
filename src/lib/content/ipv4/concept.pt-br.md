<!-- source: 97d9b1ab0a0c -->

A [Ethernet](/pt-br/protocols/ethernet) só entrega dentro de uma rede local. O IPv4 vai mais longe: ele dá a cada host um endereço que faz sentido entre redes, e deixa os **roteadores** passarem um pacote adiante até ele chegar ao host certo.

Cada pacote, ou **datagrama**, é tratado sozinho. Não há conexão nem memória de pacotes anteriores, então dois pacotes para o mesmo destino podem seguir caminhos diferentes.

O IPv4 também não promete a entrega. Pacotes podem se perder, e o protocolo não confirma a chegada, não reenvia e não controla o fluxo. Ele confere erros no próprio cabeçalho, mas não nos dados. Quando algo falha, ele pode enviar um aviso pelo [ICMP](/pt-br/protocols/icmp). Protocolos que precisam de confiabilidade, como o [TCP](/pt-br/protocols/tcp), a acrescentam por cima.
