#include "nd_solicit.c"

#include <arpa/inet.h>
#include <assert.h>
#include <stdio.h>

int main(void)
{
	const uint8_t my_mac[6] = { 0x00, 0x00, 0x5e, 0x00, 0x53, 0x10 };
	uint8_t target[16], group[16], mac[6], message[ND_SOLICIT_LEN];
	char text[INET6_ADDRSTRLEN];

	assert(inet_pton(AF_INET6, "2001:db8:0:1::1", target) == 1);
	solicited_node_group(target, group);
	multicast_mac(group, mac);
	nd_solicit(message, target, my_mac);

	printf("to %s, ", inet_ntop(AF_INET6, group, text, sizeof text));
	printf("%02X-%02X-%02X-%02X-%02X-%02X\n", mac[0], mac[1], mac[2], mac[3], mac[4], mac[5]);
	for (int i = 0; i < ND_SOLICIT_LEN; i++)
		printf("%02x%c", message[i], i % 16 == 15 ? '\n' : ' ');

	/* The example from RFC 4291. */
	assert(inet_pton(AF_INET6, "4037::01:800:200e:8c6c", target) == 1);
	solicited_node_group(target, group);
	assert(strcmp(inet_ntop(AF_INET6, group, text, sizeof text), "ff02::1:ff0e:8c6c") == 0);
	return 0;
}
