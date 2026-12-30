<!-- source: b950a8a2256c -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

O TLS começou como **SSL**, feito pela Netscape para que as pessoas pudessem digitar com segurança coisas como o número de um cartão em uma página web. A sua última versão, SSL 3.0, é de novembro de 1996. Ela nunca foi um padrão oficial, e só foi publicada para o registro histórico em 2011. <Cite rfc={6101} />

O IETF assumiu o trabalho e lhe deu um nome novo. O TLS 1.0, publicado em janeiro de 1999, era o SSL 3.0 com pequenas mudanças. <Cite rfc={2246} section="1" /> As versões 1.1 e 1.2 vieram em 2006 e 2008. <Cite rfc={4346} /> <Cite rfc={5246} /> As pessoas ainda dizem SSL, mas todas as versões com esse nome são proibidas desde 2015. <Cite rfc={7568} section="3" />

O **TLS 1.3**, de agosto de 2018, foi uma mudança maior. <Cite rfc={8446} /> Ele removeu os algoritmos antigos e criptografou a maior parte do handshake, <Cite rfc={9846} section="1.3" /> que agora leva uma ida e volta em vez de duas. <Cite rfc={5246} section="7.3" /> O texto foi revisado em julho de 2026, e o número da versão continuou o mesmo.
