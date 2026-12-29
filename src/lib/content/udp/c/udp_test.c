#include "udp.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	const uint8_t source[4] = { 192, 0, 2, 10 };
	const uint8_t destination[4] = { 198, 51, 100, 7 };
	uint8_t packet[14] = { 0xc3, 0x50, 0, 53, 0, 13, 0x0c, 0x37, 'h', 'e', 'l', 'l', 'o', 0 };
	struct udp_datagram udp;

	/* The last byte is padding from the network. The length field leaves it out. */
	assert(udp_parse(packet, sizeof packet, &udp));
	assert(udp_checksum_ok(packet, udp.length, source, destination));
	printf("port %u to %u, %zu bytes: %.*s\n", udp.source_port, udp.destination_port,
	       udp.data_length, (int)udp.data_length, (const char *)udp.data);

	/* A changed byte is detected, and so is the wrong address. */
	packet[8] = 'j';
	assert(!udp_checksum_ok(packet, udp.length, source, destination));
	packet[8] = 'h';
	assert(!udp_checksum_ok(packet, udp.length, source, source));

	/* Lengths that are too large or too small. */
	packet[5] = 15;
	assert(!udp_parse(packet, sizeof packet, &udp));
	packet[5] = 7;
	assert(!udp_parse(packet, sizeof packet, &udp));
	return 0;
}
