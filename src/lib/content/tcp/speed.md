<script>
	import Cite from '#lib/components/Cite.svelte';
	import WindowDiagram from '#lib/components/WindowDiagram.svelte';
</script>

Two limits apply at the same time: what the receiver can take, and what the network in between can carry.

### The window of the receiver

The receiver announces a [window](#field-window) of 4000 bytes, and its last acknowledgment was 1101. The sender can have at most 4000 bytes on the way.

<WindowDiagram
	firstByte={101}
	segmentBytes={1000}
	segments={8}
	caption="The stream as the sender sees it. Each new acknowledgment moves the window to the right."
	cites={[{ rfc: 9293, section: '3.4' }, { rfc: 9293, section: '3.8.6' }]}
	steps={[
		{ event: 'Half of the window is in use', note: '2000 bytes are on their way, and 2000 more may be sent.', confirmed: 1100, sent: 3100, limit: 5100 },
		{ event: 'The sender uses the rest', note: 'Now 4000 bytes are on their way, so the sender has to stop and wait.', confirmed: 1100, sent: 5100, limit: 5100 },
		{ event: 'Acknowledgment 2101 arrives', note: 'One segment is confirmed, and the window moves by the same amount.', confirmed: 2100, sent: 5100, limit: 6100 },
		{ event: 'The sender goes on', note: 'It sends the segment that the window has just let in.', confirmed: 2100, sent: 6100, limit: 6100 },
		{ event: 'Acknowledgment 4101 arrives', note: 'One acknowledgment can confirm several segments, and the window moves further.', confirmed: 4100, sent: 6100, limit: 8100 }
	]}
/>

### A window larger than 65,535 bytes

The window field has 16 bits, which is too little for fast networks. The window scale option says how many times to double the value, up to 14. A window field of 502 with a scale of 7 means 502 × 128 = 64,256 bytes. The option works only if both sides send it in their SYN. <Cite rfc={7323} section="2" />

A window of zero means “stop”. The sender then tests from time to time whether the window has opened again.

### The limit of the network

The receiver’s window says nothing about the network in between, so the sender keeps a second limit of its own, the **congestion window**. The smaller of the two applies. <Cite rfc={5681} section="3" />

| Phase                 | What happens to the congestion window |
| --------------------- | ------------------------------------------------------------------ |
| Slow start            | Starts at a few segments and can double in every round trip |
| Congestion avoidance  | Above a threshold, grows by about one segment per round trip |
| Three repeated ACKs   | Falls to about half and continues from there |
| Timer ran out         | Falls to one segment, and slow start begins again |

These are the basic rules. Systems may use other algorithms.
