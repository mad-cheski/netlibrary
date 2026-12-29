#include "ipv4.c"

#include <assert.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
	/* The header of the ping on the home page, with room for its 64 bytes of ICMP. */
	uint8_t packet[84] = {
		0x45, 0x00, 0x00, 0x54, 0x00, 0x00, 0x40, 0x00, 0x40, 0x01,
		0x4e, 0x64, 192,  0,    2,    10,   198,  51,   100,  7,
	};
	struct ipv4_header header;

	assert(ipv4_parse(packet, sizeof packet, &header));
	assert(header.header_length == 20);
	assert(header.total_length == 84);
	assert(header.dont_fragment && !header.more_fragments);
	assert(header.source == 0xc000020a);
	printf("TTL %u, protocol %u\n", header.ttl, header.protocol);

	/* A router lowers the TTL, so it must also write a new checksum. */
	packet[8]--;
	assert(!ipv4_parse(packet, sizeof packet, &header));
	memset(packet + 10, 0, 2);
	uint16_t checksum = internet_checksum(packet, 20);
	packet[10] = (uint8_t)(checksum >> 8);
	packet[11] = (uint8_t)checksum;
	assert(ipv4_parse(packet, sizeof packet, &header));
	printf("TTL %u, new checksum 0x%04x\n", header.ttl, checksum);

	/* Never trust a length field: here it claims more than what arrived. */
	assert(!ipv4_parse(packet, 40, &header));
	return 0;
}
