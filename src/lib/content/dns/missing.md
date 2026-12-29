<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

<SequenceDiagram
	caption="Resolvers also remember that a name does not exist."
	cites={[{ rfc: 2308, section: '5' }, { rfc: 1035, section: '4.1.1' }]}
	left="Resolver"
	right="example.com server"
	steps={[
		{ from: 'left', message: 'wwww.example.com, type A?', note: 'Someone typed one w too many.' },
		{ from: 'right', message: '[NXDOMAIN](#code-nxdomain)', note: 'No such name. The [SOA record](#code-soa-start-of-authority) in the reply says how long to remember that.' }
	]}
/>
