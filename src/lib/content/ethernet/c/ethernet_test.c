#include "ethernet.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	const uint8_t frame[] = {
		0xff, 0xff, 0xff, 0xff, 0xff, 0xff, /* to everyone */
		0x00, 0x00, 0x5e, 0x00, 0x53, 0x10, /* from this host */
		0x08, 0x06,                         /* carrying ARP */
	};
	struct eth_header header;

	assert(eth_parse(frame, sizeof frame, &header));
	assert(header.type == 0x0806);
	assert(eth_has_ethertype(&header));
	assert(eth_is_group(header.destination));
	assert(!eth_is_group(header.source));

	/* One byte short: the parser must refuse it. */
	assert(!eth_parse(frame, sizeof frame - 1, &header));

	printf("EtherType 0x%04x, broadcast\n", header.type);
	return 0;
}
