<!-- source: c35c154d9207 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

No começo da Internet, todos os nomes ficavam em um arquivo, o HOSTS.TXT. Um escritório central o editava, e cada host baixava uma cópia. Com o crescimento da rede, o arquivo passou a mudar com frequência demais e os downloads ficaram pesados demais. <Cite rfc={1034} section="2.1" />

Paul Mockapetris descreveu um substituto em novembro de 1983: nomes organizados em árvore, onde cada organização cuida do seu próprio galho. <Cite rfc={882} /> <Cite rfc={883} /> Depois de alguns anos de experiência, uma versão revisada saiu em novembro de 1987. Ela é até hoje a base do DNS. <Cite rfc={1034} section="2.1" /> <Cite rfc={1035} />

O que faltava era segurança. O **DNSSEC** acrescentou assinaturas, para que um registro falso possa ser percebido. <Cite rfc={4033} section="3.1" /> Mais tarde veio a criptografia entre o usuário e o resolvedor, sobre TLS em 2016 <Cite rfc={7858} section="1" /> e sobre HTTPS em 2018. <Cite rfc={8484} section="1" />
