<!-- source: 0397529e3df3 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import WindowDiagram from '#lib/components/WindowDiagram.svelte';
</script>

Dois limites valem ao mesmo tempo: o que quem recebe consegue receber, e o que a rede no meio consegue levar.

### A janela de quem recebe

Quem recebe anuncia uma [janela](#field-window) de 4000 bytes, e a sua última confirmação foi 1101. O remetente pode ter no máximo 4000 bytes a caminho.

<WindowDiagram
	firstByte={101}
	segmentBytes={1000}
	segments={8}
	caption="O stream como o remetente o vê. Cada nova confirmação move a janela para a direita."
	cites={[{ rfc: 9293, section: '3.4' }, { rfc: 9293, section: '3.8.6' }]}
	steps={[
		{ event: 'Metade da janela está em uso', note: '2000 bytes estão a caminho, e mais 2000 podem ser enviados.', confirmed: 1100, sent: 3100, limit: 5100 },
		{ event: 'O remetente usa o resto', note: 'Agora 4000 bytes estão a caminho, então o remetente precisa parar e esperar.', confirmed: 1100, sent: 5100, limit: 5100 },
		{ event: 'Chega a confirmação 2101', note: 'Um segmento foi confirmado, e a janela anda o mesmo tanto.', confirmed: 2100, sent: 5100, limit: 6100 },
		{ event: 'O remetente continua', note: 'Ele envia o segmento que a janela acabou de deixar entrar.', confirmed: 2100, sent: 6100, limit: 6100 },
		{ event: 'Chega a confirmação 4101', note: 'Uma confirmação pode confirmar vários segmentos, e a janela anda mais.', confirmed: 4100, sent: 6100, limit: 8100 }
	]}
/>

### Uma janela maior que 65.535 bytes

O campo da janela tem 16 bits, o que é pouco para redes rápidas. A opção de escala de janela diz quantas vezes dobrar o valor, até 14. Um campo de janela de 502 com uma escala de 7 significa 502 × 128 = 64.256 bytes. A opção só funciona se os dois lados a enviarem no seu SYN. <Cite rfc={7323} section="2" />

Uma janela zero significa “pare”. O remetente então testa de tempos em tempos se a janela abriu de novo.

### O limite da rede

A janela de quem recebe não diz nada sobre a rede no meio, então o remetente mantém um segundo limite só seu, a **janela de congestionamento**. Vale a menor das duas. <Cite rfc={5681} section="3" />

| Fase | O que acontece com a janela de congestionamento |
| --------------------- | ------------------------------------------------------------------ |
| Slow start (início lento) | Começa com alguns segmentos e pode dobrar a cada ida e volta |
| Congestion avoidance (prevenção de congestionamento) | Acima de um limite, cresce cerca de um segmento por ida e volta |
| Três ACKs repetidos | Cai para cerca da metade e continua dali |
| O temporizador acabou | Cai para um segmento, e o slow start recomeça |

Estas são as regras básicas. Os sistemas podem usar outros algoritmos.
