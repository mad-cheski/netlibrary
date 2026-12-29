<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

UDP does nothing about a lost datagram. The program has to notice and decide.

<SequenceDiagram
	caption="The program sets its own timer and sends the question again."
	cites={[{ rfc: 1122, section: '4.1.1', page: 77 }, { rfc: 1035, section: '4.2.1' }]}
	left="Client"
	right="Server"
	steps={[
		{ from: 'left', message: 'Question', note: 'Lost on the way. Neither side is told.', stopped: true },
		{ from: 'left', message: 'The same question again', note: 'The program waited a few seconds and got no answer.' },
		{ from: 'right', message: 'Answer', note: 'If only the answer had been lost, the server would now be answering twice.' }
	]}
/>

### What is left to the program

| If the program needs           | It must |
| ------------------------------ | ------------------------------------------------------ |
| Every message to arrive        | Set a timer and send again |
| Messages in order, only once   | Number them, and drop the repeated ones |
| To send a lot of data          | Slow down when the network is congested |
| Large messages                 | Split them into pieces that fit in one packet |

A program that needs all of this should consider TCP or another protocol that already does it. <Cite rfc={8085} section="3" />
