<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Sequence numbers wrap around

There are 2³² numbers, about 4.3 billion, and after the last one comes zero again. A comparison between two of them must take that into account. <Cite rfc={9293} section="3.4" />

The starting number is not zero. It changes with time and includes a secret, so that old segments are not mistaken for new ones and an outsider cannot guess it. <Cite rfc={9293} section="3.4.1" />

### Size of a segment

The **MSS** is the largest amount of data that a side accepts in one segment. It is announced in the SYN and does not include the headers. <Cite rfc={9293} section="3.7.1" />

| Situation                         | MSS         | Source                                |
| --------------------------------- | ----------- | ------------------------------------- |
| Ethernet with IPv4: 1500 − 40     | 1460 bytes  | <Cite rfc={9293} section="3.7.1" />   |
| Ethernet with IPv6: 1500 − 60     | 1440 bytes  | <Cite rfc={9293} section="3.7.1" />   |
| Not announced, IPv4               | 536 bytes   | <Cite rfc={9293} section="3.7.1" />   |
| Not announced, IPv6               | 1220 bytes  | <Cite rfc={9293} section="3.7.1" />   |

### A window larger than 65,535 bytes

The window field has 16 bits, which is too little for fast networks. The window scale option says how many times to double the value, up to 14. A window field of 502 with a scale of 7 means 502 × 128 = 64,256 bytes. The option works only if both sides send it in their SYN. <Cite rfc={7323} section="2.2" /> <Cite rfc={7323} section="2.3" />

A window of zero means “stop”. The sender then tests from time to time whether the window has opened again. <Cite rfc={9293} section="3.8.6.1" />

### How long to wait before sending again

The sender measures how long acknowledgments take and derives the timeout, or **RTO**, from the average and the variation. <Cite rfc={6298} section="2" />

| Rule                                        | Value                | Source                            |
| ------------------------------------------- | -------------------- | --------------------------------- |
| Before the first measurement                | 1 second             | <Cite rfc={6298} section="2" />   |
| Afterwards                                  | Average + 4 × variation | <Cite rfc={6298} section="2" /> |
| Recommended minimum                         | 1 second             | <Cite rfc={6298} section="2" />   |
| Each time the timer runs out                | Doubles              | <Cite rfc={6298} section="5" />   |

### Congestion control

The receiver’s window says nothing about the network in between, so the sender keeps a second limit of its own, the **congestion window**. The smaller of the two applies. <Cite rfc={5681} section="3.1" />

| Phase                 | What happens to the congestion window                              | Source                              |
| --------------------- | ------------------------------------------------------------------ | ----------------------------------- |
| Slow start            | Starts at a few segments and can double in every round trip        | <Cite rfc={5681} section="3.1" />   |
| Congestion avoidance  | Above a threshold, grows by about one segment per round trip       | <Cite rfc={5681} section="3.1" />   |
| Three repeated ACKs   | Falls to about half and continues from there                       | <Cite rfc={5681} section="3.2" />   |
| Timer ran out         | Falls to one segment, and slow start begins again                  | <Cite rfc={5681} section="3.1" />   |

These are the basic rules. Systems may use other algorithms. <Cite rfc={9293} section="3.8.2" />

### Why TIME-WAIT exists

The side that closes first keeps the connection for twice the **maximum segment lifetime**, which the RFC sets at 2 minutes. <Cite rfc={9293} section="3.6.1" /> <Cite rfc={9293} section="3.4.2" /> It has two reasons: its last ACK may be lost, and late segments must not end up in a new connection between the same ports. <Cite rfc={9293} section="3.3.2" />
