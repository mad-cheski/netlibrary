<script>
	import Cite from '#lib/components/Cite.svelte';
	import LookupDiagram from '#lib/components/LookupDiagram.svelte';
</script>

If the resolver does not know the answer, it starts at the end of the name and asks its way forward. The highlighted part of the name is what each server is responsible for.

<LookupDiagram
	name="www.example.com"
	caption="A full lookup with nothing in memory. Only the last server knows the address. The others say who to ask next, with [NS records](#code-ns-name-server)."
	cites={[{ rfc: 1034, section: '5.3.3' }, { rfc: 1034, section: '4.3.1' }, { rfc: 9609, section: '2' }]}
	steps={[
		{ asked: 'a root server', known: 1, answer: '“I do not know, but these servers handle com.”', note: 'Every resolver starts with a built-in list of root servers.' },
		{ asked: 'a com server', known: 2, answer: '“I do not know, but these servers handle example.com.”', note: 'It also sends their addresses, in the [additional section](#field-additional).' },
		{ asked: 'an example.com server', known: 3, answer: '“The address is 192.0.2.80.”', note: 'This server holds the original record, so [AA](#code-aa-authoritative) is set.' }
	]}
/>

The resolver remembers every step. If someone asks for mail.example.com next, it goes straight to the third server.

### Aliases

A name with a CNAME record has no other data, apart from DNSSEC records. The resolver continues with the name the alias points to, and the reply contains both records. <Cite rfc={1034} section="3.6.2" />
