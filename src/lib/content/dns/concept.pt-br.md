<!-- source: 31cb4b21e454 -->

As pessoas se lembram de nomes, mas os pacotes precisam de endereços. O DNS liga os dois. Nenhum computador tem a lista inteira. Os nomes formam uma árvore, e cada parte dela é guardada pelos servidores de quem é dono dela.

Um nome é lido **da direita para a esquerda**. Em www.example.com, o fim é a raiz, que normalmente não se escreve. Depois vêm com, example e www. Em cada nível, os servidores sabem quem é responsável pelo próximo.

Três partes participam de uma busca:

- **O resolvedor local** (*stub resolver*) é uma pequena parte do seu sistema operacional. Ele envia a pergunta a um resolvedor e espera.
- **O resolvedor recursivo** faz o trabalho. Normalmente é mantido pelo seu provedor, pela sua empresa ou por um serviço público, e se lembra das respostas.
- **Os servidores autoritativos** guardam os registros originais da sua parte da árvore.

Cada registro vem com um **tempo de vida** em segundos. Até ele acabar, um resolvedor pode responder de memória. Isso deixa o DNS rápido, e é também por isso que uma mudança pode levar horas para chegar a todos.
