[IP](/protocols/ipv4) delivers a packet to a host, but a host runs many programs. UDP adds a **port** to say which one the data is for, and a checksum to detect errors. It adds almost nothing else.

A program hands UDP one message, and UDP sends it as one **datagram**. Nothing is agreed beforehand, and the receiver gets the message whole or not at all. A datagram may be lost, arrive twice or arrive out of order, and UDP does not tell the program.

That is an advantage for two kinds of program:

- **Short questions and answers.** [DNS](/protocols/dns) sends one datagram and gets one back, without the cost of opening a connection.
- **Data that ages quickly.** In a call, a late piece of sound is useless, so sending it again does not help.

UDP can also send to many devices at once, by broadcast or multicast, which TCP cannot.
