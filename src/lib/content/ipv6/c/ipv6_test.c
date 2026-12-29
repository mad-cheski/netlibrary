#include "ipv6.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* The first fragment of a UDP datagram: 40 + 8 + 8 bytes. */
	uint8_t packet[56] = {
		0x60, 0x01, 0x23, 0x45, 0, 16, 44, 64,			/* next header: fragment */
		0x20, 0x01, 0x0d, 0xb8, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0x10,
		0x20, 0x01, 0x0d, 0xb8, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0x07,
		17, 0, 0x00, 0x01, 0, 0, 0, 1,				/* UDP, offset 0, more follow */
	};
	struct ipv6_header header;
	struct ipv6_payload payload;

	assert(ipv6_parse(packet, sizeof packet, &header));
	assert(header.traffic_class == 0 && header.hop_limit == 64);
	assert(header.source[15] == 0x10 && header.destination[15] == 0x07);
	assert(ipv6_find_payload(packet, &header, &payload));
	assert(payload.data == packet + 48 && payload.more_fragments);
	printf("flow 0x%05x, protocol %u, %zu bytes\n", (unsigned)header.flow_label,
	       payload.protocol, payload.length);

	/* A later fragment, with data from byte 1448, does not start with a UDP header. */
	packet[42] = 1448 >> 8;
	packet[43] = 1448 & 0xff;
	assert(!ipv6_find_payload(packet, &header, &payload));

	/* Destination options that claim 2048 bytes must not lead outside the packet. */
	packet[6] = NEXT_DESTINATION_OPTIONS;
	packet[41] = 255;
	assert(ipv6_parse(packet, sizeof packet, &header));
	assert(!ipv6_find_payload(packet, &header, &payload));

	/* An authentication header of (4 + 2) * 4 = 24 bytes does not fit in 16. */
	packet[6] = NEXT_AUTHENTICATION;
	packet[41] = 4;
	assert(ipv6_parse(packet, sizeof packet, &header));
	assert(!ipv6_find_payload(packet, &header, &payload));

	/* One of (2 + 2) * 4 = 16 bytes does, and leaves an empty payload. */
	packet[41] = 2;
	assert(ipv6_find_payload(packet, &header, &payload));
	assert(payload.protocol == 17 && payload.length == 0);

	/* A payload length larger than what arrived is rejected. */
	assert(!ipv6_parse(packet, 50, &header));
	return 0;
}
