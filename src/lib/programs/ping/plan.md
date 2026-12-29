<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>


Ping sends a small [ICMP](/protocols/icmp) message, and every host must send it back. There is no port and no program on the other side: the system itself answers.

<SequenceDiagram
	caption="One request that is answered, and one that is not."
	cites={[{ rfc: 792, page: 14 }, { rfc: 1122, section: '3.2.2.6', page: 42 }]}
	left="Your program"
	right="Host"
	steps={[
		{ from: 'left', message: 'Echo request, sequence 1', note: 'sendto(), and the clock starts.' },
		{ from: 'right', message: 'Echo reply, sequence 1', note: 'recv() returns, and the clock stops.' },
		{ from: 'left', message: 'Echo request, sequence 2', note: 'Lost on the way. After one second, the program goes on.', stopped: true }
	]}
/>
