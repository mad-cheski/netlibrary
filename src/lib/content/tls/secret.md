<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

To encrypt, both sides need the same key. But how do they agree on one if everybody can listen? Each side makes up a secret number, turns it into a public one and sends only that.

<SequenceDiagram
	caption="Known as the Diffie-Hellman exchange. The public numbers travel in the [key share](#code-key-share) extension."
	cites={[{ rfc: 9846, section: '4.3.8' }, { rfc: 9846, section: '7.4.2' }]}
	left="Browser"
	right="Server"
	stateLabel={['Browser, in private:', 'Server, in private:']}
	steps={[
		{ from: 'left', message: 'My public number is A', note: 'Everybody can see A.', states: ['secret a', 'secret b'] },
		{ from: 'right', message: 'My public number is B', note: 'Everybody can see B.', states: ['a and B make the key', 'b and A make the key'] }
	]}
/>

Each side combines its own secret with the public number of the other, and **both get the same key.** Someone who only saw A and B cannot calculate it. The numbers are new for every connection, so stealing the private key of the server later does not reveal old conversations.
