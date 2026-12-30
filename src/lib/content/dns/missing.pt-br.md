<!-- source: d85885be8e60 -->

<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="Os resolvedores também se lembram de que um nome não existe."
	cites={[{ rfc: 2308, section: '5' }, { rfc: 1035, section: '4.1.1' }]}
	left="Resolvedor"
	right="Servidor de example.com"
	steps={[
		{ from: 'left', message: 'wwww.example.com, tipo A?', note: 'Alguém digitou um w a mais.' },
		{ from: 'right', message: '[NXDOMAIN](#code-nxdomain)', note: 'Esse nome não existe. O [registro SOA](#code-soa-start-of-authority) na resposta diz por quanto tempo lembrar disso.' }
	]}
/>
