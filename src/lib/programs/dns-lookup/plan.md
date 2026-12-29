<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


Most programs call `getaddrinfo()` and never see DNS. This one speaks it directly: one message goes out, one comes back, and there is no connection to open or close.

<SequenceDiagram
	caption="A lookup where the first question is lost."
	cites={[{ rfc: 1035, section: '4.2.1' }, { rfc: 5452, section: '9.1' }]}
	left="Your program"
	right="DNS server"
	steps={[
		{ from: 'left', message: 'www.example.com, type A?', note: 'send(). The datagram is lost, and nobody tells us.', stopped: true },
		{ from: 'left', message: 'The same question', note: 'Two seconds later, recv() gives up, and the program tries again.' },
		{ from: 'right', message: '192.0.2.80', note: 'The answer has the same ID and repeats the question.' }
	]}
/>
