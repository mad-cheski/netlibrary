#include "arp.c"

#include <assert.h>
#include <stdio.h>

static void print_packet(const char *label, const uint8_t packet[ARP_PACKET_LEN])
{
	printf("%s\n", label);
	for (int i = 0; i < ARP_PACKET_LEN; i++)
		printf("%02x%c", packet[i], i % 14 == 13 ? '\n' : ' ');
}

int main(void)
{
	const uint8_t host_mac[] = { 0x00, 0x00, 0x5e, 0x00, 0x53, 0x10 };
	const uint8_t router_mac[] = { 0x00, 0x00, 0x5e, 0x00, 0x53, 0x01 };
	const uint8_t host_ip[] = { 192, 0, 2, 10 };
	const uint8_t router_ip[] = { 192, 0, 2, 1 };
	uint8_t packet[ARP_PACKET_LEN];

	arp_build_request(packet, host_mac, host_ip, router_ip);
	assert(packet[7] == ARP_REQUEST);
	print_packet("request", packet);

	/* Only the owner of the address may answer. */
	assert(!arp_answer(packet, host_mac, host_ip));
	assert(arp_answer(packet, router_mac, router_ip));
	assert(packet[7] == ARP_REPLY);
	assert(memcmp(packet + 8, router_mac, 6) == 0); /* the answer */
	assert(memcmp(packet + 14, router_ip, 4) == 0);
	assert(memcmp(packet + 18, host_mac, 6) == 0);  /* back to whoever asked */
	assert(memcmp(packet + 24, host_ip, 4) == 0);
	print_packet("reply", packet);

	/* A reply must never trigger another reply. */
	assert(!arp_answer(packet, host_mac, host_ip));
	return 0;
}
