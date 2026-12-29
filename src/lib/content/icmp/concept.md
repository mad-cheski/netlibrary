[IPv4](/protocols/ipv4) sends packets without knowing whether they arrive. When a router or host has to discard one, ICMP is how it tells the sender what happened. It gives feedback, but it does not make IPv4 reliable: some packets still disappear without any report.

Messages come in two groups.

- **Errors** report a problem with a specific packet, such as an unreachable destination.
- **Queries** ask a question and expect an answer. The echo request, used by ping, is the best known.

An error message includes the header and at least the first 8 data bytes of the packet that caused it. That is enough for the sender to tell which program sent the packet.
