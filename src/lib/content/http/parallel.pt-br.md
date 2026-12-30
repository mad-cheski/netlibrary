<!-- source: cbd254bd559c -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
</script>

Uma página precisa de dezenas de arquivos. No HTTP/1.1, as respostas de uma conexão vêm uma depois da outra, e uma lenta segura as demais. Os navegadores abrem várias conexões para contornar isso.

<EncapsulationDiagram
	timeline
	caption="HTTP/1.1, uma conexão. O arquivo pequeno espera pelo grande."
	cites={[{ rfc: 9112, section: '9.3.2' }]}
	parts={[
		{ label: 'Imagem grande', size: 'resposta 1', layer: 'application', grow: 4 },
		{ label: 'Folha de estilo', size: 'resposta 2' }
	]}
/>

O HTTP/2 corta as respostas em [quadros](#header) e os mistura. O [identificador do stream](#field-stream) diz a que pedido cada pedaço pertence.

<EncapsulationDiagram
	timeline
	caption="HTTP/2, uma conexão. O arquivo pequeno chega primeiro, mesmo tendo sido pedido em segundo."
	cites={[{ rfc: 9113, section: '1' }, { rfc: 9113, section: '5' }]}
	parts={[
		{ label: 'Imagem', size: 'stream 1', layer: 'application' },
		{ label: 'Estilo', size: 'stream 3' },
		{ label: 'Imagem', size: 'stream 1', layer: 'application' },
		{ label: 'Estilo', size: 'stream 3' },
		{ label: 'Imagem', size: 'stream 1', layer: 'application', grow: 1.6 }
	]}
/>

Resta um problema. O TCP entrega tudo em ordem, então um único pacote perdido para **todos** os streams até ser enviado de novo. O HTTP/3 resolve isso com o QUIC, que conhece os streams: só os que perderam algo precisam esperar. <Cite rfc={9114} section="1.1" />

### O que muda entre as versões

|                          | HTTP/1.1                | HTTP/2                 | HTTP/3                    |
| ------------------------ | ----------------------- | ---------------------- | ------------------------- |
| Transportado por | TCP, com ou sem TLS | TCP, em navegadores sempre com TLS | QUIC sobre UDP |
| Formato | Texto | Quadros binários | Quadros binários |
| Respostas em uma conexão | Uma por vez, em ordem | Muitas ao mesmo tempo | Muitas ao mesmo tempo |
| Cabeçalhos | Repetidos toda vez | Comprimidos com HPACK | Comprimidos com QPACK |

No HTTP/2 e no HTTP/3, a primeira linha desapareceu. O método, o caminho e o site viram cabeçalhos com dois-pontos na frente, como `:method` e `:authority`.
