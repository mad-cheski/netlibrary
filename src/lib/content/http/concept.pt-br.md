<!-- source: 44f3a6d8c03b -->

O HTTP é uma conversa com uma regra simples: **o cliente pede, o servidor responde.** Um pedido diz o que você quer fazer e com o quê. A resposta começa com um número que diz como foi.

O endereço tem tudo de que o cliente precisa. Em `https://www.example.com/hello.txt`:

- **https** significa HTTP dentro de [TLS](/pt-br/protocols/tls), na porta 443. Com `http` não há criptografia, e a porta é a 80.
- **www.example.com** é o servidor. O [DNS](/pt-br/protocols/dns) encontra o endereço dele.
- **/hello.txt** é o que você quer dele.

### Ele não tem memória

Cada pedido vale por si só. O servidor não precisa se lembrar do anterior. Isso facilita dividir o trabalho entre muitos servidores, mas então como uma loja sabe o que há no seu carrinho? Com **cookies**: o servidor dá ao navegador um pequeno texto, e o navegador o envia de volta em cada pedido.

### Cópias por toda parte

O pedido mais rápido é o que não é feito. Navegadores e servidores no caminho guardam cópias das respostas, e o servidor decide por quanto tempo. Uma boa parte dos cabeçalhos só existe para isso.
