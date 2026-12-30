<!-- source: 1d6a34e8bef3 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O navegador adivinha que tipo de key share o servidor aceita e já o envia. É por isso que uma ida e volta basta.

<SequenceDiagram
	caption="Um handshake do TLS 1.3, um pouco simplificado. O servidor envia todas as suas mensagens juntas. A etiqueta mostra o que os outros na rede veem."
	cites={[{ rfc: 9846, section: '2' }]}
	left="Navegador"
	right="Servidor"
	stateLabel="O que os outros veem:"
	steps={[
		{ from: 'left', message: '[ClientHello](#code-clienthello): quero www.example.com', note: 'Com as [versões](#code-supported-versions) e as [cifras](#table-cipher-suites) que suporta, e o seu [key share](#code-key-share).', states: ['legível por qualquer um'] },
		{ from: 'right', message: '[ServerHello](#code-serverhello): TLS 1.3, com esta cifra', note: 'Com o seu próprio key share. Agora os dois lados conseguem calcular as chaves.', states: ['legível por qualquer um'] },
		{ from: 'right', message: '[Certificate](#code-certificate): eu sou www.example.com', note: 'Depois vem [CertificateVerify](#code-certificateverify): uma assinatura que prova que ele tem a chave privada.', states: ['criptografado'] },
		{ from: 'right', message: '[Finished](#code-finished)', note: 'Uma verificação de todas as mensagens até aqui. Se alguém mudou uma delas, aparece aqui.', states: ['criptografado'] },
		{ from: 'left', message: '[Finished](#code-finished)', note: 'O navegador conferiu o certificado e a assinatura, e envia a sua própria verificação.', states: ['criptografado'] },
		{ from: 'left', message: '[Dados](#code-application-data): GET /hello.txt', note: 'Enviado logo em seguida, sem esperar.', states: ['criptografado'] }
	]}
/>

### Números de versão

| Onde | O que o TLS 1.3 escreve ali |
| ------------------------------------- | ------------------------- |
| Cabeçalho do registro | 0x0303, que significa TLS 1.2. Na primeira mensagem, muitas vezes 0x0301 |
| Campo de versão do ClientHello | 0x0303, que significa TLS 1.2 |
| Extensão das versões suportadas | 0x0304, a verdadeira |

Parece um erro, mas é de propósito. Muitos dispositivos recusavam conexões com um número que não conheciam, então o TLS 1.3 se disfarça de TLS 1.2. <Cite rfc={9846} section="E.4" /> Quando você analisa o tráfego, só a extensão diz a verdade.

### TLS sobre UDP

O [QUIC](/pt-br/protocols/http#code-http-3), o transporte do HTTP/3, usa o mesmo handshake do TLS 1.3, mas não os registros. Ele criptografa os seus próprios pacotes com as chaves que o handshake fornece.
