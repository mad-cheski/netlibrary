<script>
	import Cite from '#lib/components/Cite.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

The sender has five segments of 1000 bytes. The second one disappears.

<SequenceDiagram
	caption="Fast retransmit. Three repeated acknowledgments tell the sender what is missing before its timer runs out."
	cites={[{ rfc: 5681, section: '3.2' }, { rfc: 9293, section: '3.4' }]}
	left="Sender"
	right="Receiver"
	steps={[
		{ from: 'left', message: 'Bytes 101 to 1100', note: 'The first segment arrives.' },
		{ from: 'right', message: 'ACK 1101', note: 'I have everything before 1101.' },
		{ from: 'left', message: 'Bytes 1101 to 2100', note: 'Lost on the way.', stopped: true },
		{ from: 'left', message: 'Bytes 2101 to 5100, in three segments', note: 'They arrive. The receiver keeps them, but there is a gap before them.' },
		{ from: 'right', message: 'ACK 1101, three times', note: 'One for each segment that arrived: I am still waiting for 1101.' },
		{ from: 'left', message: 'Bytes 1101 to 2100 again', note: 'The gap is filled.' },
		{ from: 'right', message: 'ACK 5101', note: 'One acknowledgment confirms everything at once.' }
	]}
/>

If too few segments follow the lost one, there are not enough repeated acknowledgments. The sender then waits for its timer.

### How long to wait before sending again

The sender measures how long acknowledgments take and derives the timeout, or **RTO**, from the average and the variation. <Cite rfc={6298} section="2" /> <Cite rfc={6298} section="5" />

| Rule                                        | Value |
| ------------------------------------------- | -------------------- |
| Before the first measurement                | 1 second |
| Afterwards                                  | Average + 4 × variation |
| Recommended minimum                         | 1 second |
| Each time the timer runs out                | Doubles |
