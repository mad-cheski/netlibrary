<!-- source: eb4dcd9041b4 -->

O [IP](/pt-br/protocols/ipv4) entrega um pacote a um host, mas um host roda muitos programas. O UDP acrescenta uma **porta** para dizer para qual deles são os dados, e um checksum para detectar erros. Não acrescenta quase mais nada.

Um programa entrega ao UDP uma mensagem, e o UDP a envia como um **datagrama**. Nada é combinado antes, e quem recebe ganha a mensagem inteira ou não ganha nada. Um datagrama pode se perder, chegar duas vezes ou chegar fora de ordem, e o UDP não avisa o programa.

Isso é uma vantagem para dois tipos de programa:

- **Perguntas e respostas curtas.** O [DNS](/pt-br/protocols/dns) envia um datagrama e recebe outro, sem o custo de abrir uma conexão.
- **Dados que envelhecem rápido.** Em uma chamada, um pedaço de som atrasado é inútil, então enviá-lo de novo não ajuda.

O UDP também consegue enviar a muitos dispositivos de uma vez, por broadcast ou multicast, o que o TCP não consegue.
