<!-- source: 66436b774c0b -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O UDP não faz nada por um datagrama perdido. É o programa que precisa perceber e decidir.

<SequenceDiagram
	caption="O programa liga o seu próprio temporizador e envia a pergunta de novo."
	cites={[{ rfc: 1122, section: '4.1.1', page: 77 }, { rfc: 1035, section: '4.2.1' }]}
	left="Cliente"
	right="Servidor"
	steps={[
		{ from: 'left', message: 'Pergunta', note: 'Perdida no caminho. Nenhum dos lados é avisado.', stopped: true },
		{ from: 'left', message: 'A mesma pergunta de novo', note: 'O programa esperou alguns segundos e não recebeu resposta.' },
		{ from: 'right', message: 'Resposta', note: 'Se só a resposta tivesse se perdido, o servidor agora estaria respondendo duas vezes.' }
	]}
/>

### O que fica para o programa

| Se o programa precisa | Ele tem que |
| ------------------------------ | ------------------------------------------------------ |
| Que toda mensagem chegue | Ligar um temporizador e enviar de novo |
| De mensagens em ordem, uma só vez | Numerá-las, e descartar as repetidas |
| Enviar muitos dados | Diminuir a velocidade quando a rede está congestionada |
| De mensagens grandes | Dividi-las em pedaços que caibam em um pacote |

Um programa que precisa de tudo isso deveria considerar o TCP ou outro protocolo que já o faça. <Cite rfc={8085} section="3" />
