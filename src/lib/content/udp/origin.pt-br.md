<!-- source: 3a942f8f91d9 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Jon Postel publicou o UDP em 28 de agosto de 1980, em um documento de apenas três páginas. O [TCP](/pt-br/protocols/tcp) já existia para programas que precisavam de entrega confiável. O UDP era para os outros: programas que queriam enviar uma mensagem com o mínimo possível de protocolo. Os primeiros usos que ele lista são um servidor de nomes e uma transferência simples de arquivos. <Cite rfc={768} page={3} />

Ele nunca foi substituído. Uma revisão dos protocolos da Internet em 1989 não encontrou nenhum erro conhecido nele. <Cite rfc={1122} section="4.1.2" page={77} />

O UDP também é a base de projetos mais novos. O QUIC, publicado em 2021, constrói conexões seguras e confiáveis em cima dele. <Cite rfc={9000} section="1" />
