A device that joins a network knows nothing about it. To communicate, it needs an address, the subnet mask, the address of the router and a [DNS](/protocols/dns) server. A **DHCP server** gives it all of these in one conversation. At home, the server is usually inside the router.

The address is not given but lent. The loan is called a **lease** and has a fixed duration. A device that stays connected renews it again and again. When a device leaves without a word, its address becomes free as soon as the lease ends.

There is a puzzle here: how do you ask for an address if you do not have one? The device sends its question from 0.0.0.0 to 255.255.255.255, a broadcast that every device on the local network receives.

IPv6 works differently. Devices can build their own address from what the router announces, as the [IPv6 page](/protocols/ipv6#autoconfiguration) shows. There is also a DHCP for IPv6, but it is a separate protocol with its own messages and ports.
