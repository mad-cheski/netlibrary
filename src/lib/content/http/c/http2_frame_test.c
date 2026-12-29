#include "http2_frame.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* HEADERS, with the flags END_STREAM (1) and END_HEADERS (4), on stream 1. */
	const uint8_t header[HTTP2_HEADER_LEN] = { 0, 0, 29, 1, 0x05, 0, 0, 0, 1 };
	struct http2_frame frame = http2_read_frame(header);

	printf("type %d, flags 0x%02x, stream %u, %u bytes\n", frame.type, (unsigned)frame.flags,
	       (unsigned)frame.stream, (unsigned)frame.length);

	/* The largest values, and the reserved bit set. */
	const uint8_t largest[HTTP2_HEADER_LEN] = { 255, 255, 255, 0, 0, 255, 255, 255, 255 };
	assert(http2_read_frame(largest).length == 16777215);
	assert(http2_read_frame(largest).stream == 2147483647);
	return 0;
}
