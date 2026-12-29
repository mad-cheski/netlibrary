#include "tcp.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* A SYN from port 50000 to 443, with MSS, no operation and window scale. */
	uint8_t segment[28] = {
		0xc3, 0x50, 0x01, 0xbb, 0, 0, 0, 100, 0, 0, 0, 0, 0x70, TCP_SYN, 0xfa, 0xf0,
		0,    0,    0,	  0,	2, 4, 0x05, 0xb4, 1, 3, 3, 7,
	};
	struct tcp_header tcp;

	assert(tcp_parse(segment, sizeof segment, &tcp));
	assert(tcp.flags == TCP_SYN && tcp.sequence == 100 && tcp.window == 64240);
	printf("%u to %u, header %zu bytes, MSS %u, window scale %u\n", tcp.source_port,
	       tcp.destination_port, tcp.header_length, tcp.mss, tcp.window_scale);

	/* A scale above 14 counts as 14. */
	segment[27] = 200;
	assert(tcp_parse(segment, sizeof segment, &tcp) && tcp.window_scale == 14);

	/* An option with length zero, and one that goes past the header. */
	segment[21] = 0;
	assert(!tcp_parse(segment, sizeof segment, &tcp));
	segment[21] = 9;
	assert(!tcp_parse(segment, sizeof segment, &tcp));

	/* A header that claims to be larger than the segment, or smaller than 20 bytes. */
	segment[12] = 0xf0;
	assert(!tcp_parse(segment, sizeof segment, &tcp));
	segment[12] = 0x40;
	assert(!tcp_parse(segment, sizeof segment, &tcp));
	return 0;
}
