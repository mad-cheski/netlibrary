<!-- source: 926884f52a3f -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import LookupDiagram from '#lib/components/LookupDiagram.svelte';
</script>

Se o resolvedor não sabe a resposta, ele começa pelo fim do nome e vai perguntando adiante. A parte destacada do nome é aquela pela qual cada servidor é responsável.

<LookupDiagram
	name="www.example.com"
	caption="Uma busca completa, sem nada na memória. Só o último servidor sabe o endereço. Os outros dizem a quem perguntar em seguida, com [registros NS](#code-ns-name-server)."
	cites={[{ rfc: 1034, section: '5.3.3' }, { rfc: 1034, section: '4.3.1' }, { rfc: 9609, section: '2' }]}
	steps={[
		{ asked: 'um servidor raiz', known: 1, answer: '“Eu não sei, mas estes servidores cuidam de com.”', note: 'Todo resolvedor começa com uma lista embutida de servidores raiz.' },
		{ asked: 'um servidor de com', known: 2, answer: '“Eu não sei, mas estes servidores cuidam de example.com.”', note: 'Ele também envia os endereços deles, na [seção adicional](#field-additional).' },
		{ asked: 'um servidor de example.com', known: 3, answer: '“O endereço é 192.0.2.80.”', note: 'Este servidor guarda o registro original, então [AA](#code-aa-authoritative) está ligado.' }
	]}
/>

O resolvedor se lembra de cada passo. Se em seguida alguém pedir mail.example.com, ele vai direto ao terceiro servidor.

### Apelidos

Um nome com um registro CNAME não tem outros dados, além de registros do DNSSEC. O resolvedor continua com o nome para onde o apelido aponta, e a resposta traz os dois registros. <Cite rfc={1034} section="3.6.2" />
