<!-- source: 001d52da12ea -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import PathDiagram from '#lib/components/PathDiagram.svelte';
</script>

Os endereços IPv4 continuam os mesmos de ponta a ponta. Os endereços MAC mudam a cada enlace, e o [tempo de vida](#field-ttl) (TTL) cai em cada roteador.

<PathDiagram
	packet
	caption="Um pacote atravessando dois roteadores. Os valores destacados mudaram desde o enlace anterior."
	cites={[{ rfc: 791, section: '2.2' }, { rfc: 1812, section: '5.3.1' }]}
	devices={[
		{ name: 'Host A', note: '192.0.2.10' },
		{ name: 'Roteador 1', note: 'procura 198.51.100.7, baixa o TTL' },
		{ name: 'Roteador 2', note: 'procura 198.51.100.7, baixa o TTL' },
		{ name: 'Host B', note: '198.51.100.7' }
	]}
	links={[
		{ rows: [
			{ label: 'IP de origem', value: '192.0.2.10' },
			{ label: 'IP de destino', value: '198.51.100.7' },
			{ label: 'TTL', value: '64' },
			{ label: 'MAC de origem', value: '00-00-5E-00-53-10' },
			{ label: 'MAC de destino', value: '00-00-5E-00-53-01' }
		] },
		{ rows: [
			{ label: 'IP de origem', value: '192.0.2.10' },
			{ label: 'IP de destino', value: '198.51.100.7' },
			{ label: 'TTL', value: '63', changes: true },
			{ label: 'MAC de origem', value: '00-00-5E-00-53-02', changes: true },
			{ label: 'MAC de destino', value: '00-00-5E-00-53-03', changes: true }
		] },
		{ rows: [
			{ label: 'IP de origem', value: '192.0.2.10' },
			{ label: 'IP de destino', value: '198.51.100.7' },
			{ label: 'TTL', value: '62', changes: true },
			{ label: 'MAC de origem', value: '00-00-5E-00-53-04', changes: true },
			{ label: 'MAC de destino', value: '00-00-5E-00-53-07', changes: true }
		] }
	]}
/>

### Escolher o próximo salto

Um roteador compara o endereço de destino com todas as rotas que conhece e fica com a mais específica. Com rotas para 198.51.0.0/16 e 198.51.100.0/24, um pacote para 198.51.100.7 segue a segunda, porque 24 bits coincidem em vez de 16. <Cite rfc={1812} section="5.2.4.3" />
