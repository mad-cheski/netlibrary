#include "checksum.c"

#include <assert.h>
#include <stdio.h>

#define ICMPV6 58

int main(void)
{
	const uint8_t source[16] = { 0x20, 0x01, 0x0d, 0xb8, [7] = 1, [15] = 0x10 };
	const uint8_t destination[16] = { 0x20, 0x01, 0x0d, 0xb8, [7] = 2, [15] = 0x07 };
	const uint8_t other[16] = { 0x20, 0x01, 0x0d, 0xb8, [7] = 2, [15] = 0x08 };

	/* ICMPv6 echo request, type 128, identifier 1, sequence 1. */
	uint8_t message[8] = { 128, 0, 0, 0, 0, 1, 0, 1 };

	uint16_t checksum = ipv6_checksum(source, destination, ICMPV6, message, sizeof message);
	message[2] = (uint8_t)(checksum >> 8);
	message[3] = (uint8_t)checksum;
	printf("checksum 0x%04x\n", checksum);

	/* The receiver accepts it, but not at another address. */
	assert(ipv6_checksum(source, destination, ICMPV6, message, sizeof message) == 0);
	assert(ipv6_checksum(source, other, ICMPV6, message, sizeof message) != 0);
	return 0;
}
