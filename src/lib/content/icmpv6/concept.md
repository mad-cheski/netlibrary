In IPv4, ICMP mostly reports problems. In IPv6, the network does not work without it. ICMPv6 has two jobs:

- **Reporting.** A router or host that discards a packet tells the sender why, and ping uses it to test whether a device answers. This part is close to ICMP for IPv4.
- **Neighbor Discovery.** Devices on the same link use it to find routers, learn the network prefix, translate addresses into MAC addresses and notice when a neighbor disappears.

ICMPv6 travels inside IPv6 packets, identified by next header 58. Every IPv6 device must implement it in full.

Neighbor Discovery replaces broadcasts with multicast. To look up an address, a device writes to a small group that the owner of the address belongs to, so other devices are normally not disturbed.
