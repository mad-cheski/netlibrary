<!-- source: deaf45743afa -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

O Internet Protocol foi projetado para juntar redes de pacotes separadas em um sistema maior, que os autores chamavam de “catenet”. <Cite rfc={791} section="1.1" />

A especificação foi preparada para a DARPA, a agência de pesquisa do Departamento de Defesa dos Estados Unidos. A RFC 760 foi publicada em janeiro de 1980. <Cite rfc={760} page={1} /> A RFC 791, editada por Jon Postel, a substituiu em setembro de 1981, e ainda é a especificação básica do IPv4. <Cite rfc={791} />

Três mudanças posteriores importam para quem lê esse documento hoje:

- **1998:** o byte Type of Service foi redefinido para dar prioridade a pacotes. <Cite rfc={2474} section="3" />
- **2001:** dois bits desse mesmo byte passaram a avisar sobre congestionamento. <Cite rfc={3168} section="5" />
- **As classes A, B e C** foram abandonadas em favor de prefixos de qualquer tamanho, como em 192.0.2.0/24. <Cite rfc={4632} section="3.1" />
