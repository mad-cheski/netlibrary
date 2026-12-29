#include "icmp.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	uint8_t data[56], request[64], reply[64];

	for (size_t i = 0; i < sizeof data; i++)
		data[i] = (uint8_t)i;

	size_t length = icmp_build_echo(request, sizeof request, 0x1c46, 1, data, sizeof data);
	assert(length == 64);
	assert(internet_checksum(request, length) == 0);
	printf("checksum 0x%02x%02x\n", request[2], request[3]);

	/* What the other host does: change the type and recalculate the checksum. */
	memcpy(reply, request, length);
	reply[0] = ICMP_TYPE_ECHO_REPLY;
	put_u16(reply + 2, 0);
	put_u16(reply + 2, internet_checksum(reply, length));
	assert(icmp_is_reply_to(reply, length, request, length));

	/* A reply longer than the request is not an answer to it. */
	assert(!icmp_is_reply_to(reply, length, request, ICMP_HEADER_LEN));

	/* A single changed byte makes the checksum fail. */
	reply[20] ^= 0xff;
	assert(!icmp_is_reply_to(reply, length, request, length));

	assert(icmp_build_echo(request, 10, 1, 1, data, sizeof data) == 0);
	return 0;
}
