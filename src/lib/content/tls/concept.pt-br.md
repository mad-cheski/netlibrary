<!-- source: 8a84a129c9d7 -->

Tudo o que é enviado por [TCP](/pt-br/protocols/tcp) pode ser lido e alterado por quem está no caminho: o Wi-Fi de um café, o provedor, qualquer roteador. O TLS constrói um canal protegido em cima dessa conexão. Ele dá três garantias:

- **Ninguém mais consegue ler.** Os dados são criptografados.
- **Ninguém consegue alterar.** Qualquer mudança é percebida, e a conexão termina.
- **Você está falando com o servidor certo.** Ele prova o seu nome com um certificado.

Um programa que já funciona sobre TCP pode usar TLS com poucas mudanças, porque o TLS não se importa com o que leva. Foi assim que HTTP virou HTTPS, e e-mail, DNS e bancos de dados fazem o mesmo. Neste site, o TLS faz parte da camada 7, porque normalmente roda dentro do programa, como uma biblioteca, e não no sistema operacional.

### O que é um certificado

Um arquivo que diz: “esta chave pública pertence a www.example.com”, assinado por uma **autoridade certificadora**. O seu sistema vem com uma lista de autoridades em que confia. O servidor também tem a metade privada da chave, que nunca envia a ninguém. Ele só a usa para assinar.

### O que ele não esconde

Alguém na rede ainda vê quais endereços conversam entre si, quando, e mais ou menos quanto. O [nome do site](#code-server-name) também fica visível, a não ser que os dois lados suportem [Encrypted ClientHello](#code-encrypted-clienthello). E um certificado válido só diz **quem** está do outro lado, não se é honesto.
