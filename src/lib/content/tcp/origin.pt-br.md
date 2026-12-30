<!-- source: 3e8d57e760c1 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

O TCP vem de uma ideia que Vint Cerf e Bob Kahn publicaram em maio de 1974: deixar programas conversarem entre redes diferentes sem depender de nenhuma delas. No começo, o TCP também fazia o trabalho do IP. Os dois foram separados depois, para que outros protocolos pudessem usar a mesma metade de baixo.

A RFC 761 o descreveu em janeiro de 1980. <Cite rfc={761} /> A RFC 793 veio em setembro de 1981 e continuou sendo a especificação básica por quatro décadas. <Cite rfc={793} />

Ao longo desses anos, correções e acréscimos se espalharam por muitos documentos. Um dos mais importantes, o **controle de congestionamento**, foi projetado por Van Jacobson e se tornou obrigatório em 1989. Em agosto de 2022, a RFC 9293 reuniu as mudanças da especificação básica e substituiu a RFC 793. O controle de congestionamento ainda tem documentos próprios, como a RFC 5681. <Cite rfc={9293} section="1" /> <Cite rfc={5681} />
