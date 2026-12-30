<!-- source: bc95c701b8ab -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
</script>

Antes que o pedido possa sair, outros protocolos precisam fazer a sua parte. Em uma primeira visita, cada um normalmente custa uma ida e volta até o outro lado.

<EncapsulationDiagram
	timeline
	caption="O primeiro pedido a um site novo por HTTPS. Fora de escala."
	cites={[{ rfc: 9110, section: '4.3.2' }, { rfc: 9293, section: '3.5' }, { rfc: 9846, section: '2' }]}
	parts={[
		{ label: 'DNS', size: '1 ida e volta', layer: 'application' },
		{ label: 'TCP', size: '1 ida e volta', layer: 'transport' },
		{ label: 'TLS', size: '1 ida e volta', layer: 'application' },
		{ label: 'HTTP', size: '1 ida e volta, depois o conteúdo', layer: 'application', grow: 1.6 }
	]}
/>

- **[DNS](/pt-br/protocols/dns):** que endereço www.example.com tem? São mais viagens se o resolvedor não souber.
- **[TCP](/pt-br/protocols/tcp#opening):** o handshake de três vias abre a conexão.
- **[TLS](/pt-br/protocols/tls#handshake):** chaves e certificado.
- **HTTP:** finalmente, o pedido.

O próximo pedido ao mesmo site pula os três primeiros, porque a conexão continua aberta.

### Escolher a versão

O navegador não tenta uma depois da outra. Ele oferece `h2` e `http/1.1` dentro do handshake do TLS, na [extensão ALPN](/pt-br/protocols/tls#code-application-protocol), e o servidor escolhe uma. O HTTP/3 usa UDP, então precisa de outro caminho: o servidor o anuncia em um cabeçalho `Alt-Svc`, e o navegador pode usá-lo dali em diante. <Cite rfc={9114} section="3.1.1" /> O [registro HTTPS](/pt-br/protocols/dns#code-https-web-service) do DNS pode avisar até antes da primeira conexão.
