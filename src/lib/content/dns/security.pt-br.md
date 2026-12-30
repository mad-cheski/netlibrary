<!-- source: d5d824ea17b6 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

| Ameaça | Proteção | Fonte |
| ---------------------------------------- | ------------------------------------------------------- | -------------------------------------- |
| Um atacante adivinha o ID e envia antes uma resposta falsa | ID aleatório e porta de origem aleatória | <Cite rfc={5452} section="9.2" /> |
| Um servidor ou resolvedor altera um registro | DNSSEC: o dono da zona assina os registros | <Cite rfc={4033} section="3.1" /> |
| Alguém na rede lê as perguntas | DNS sobre TLS ou sobre HTTPS | <Cite rfc={7858} section="1" /> <Cite rfc={8484} section="8.1" /> |

Eles fazem trabalhos diferentes. O DNSSEC prova que um registro é autêntico, mas não o esconde. <Cite rfc={4033} section="4" /> O TLS e o HTTPS escondem a conversa com o resolvedor, mas não provam que o resolvedor diz a verdade.
