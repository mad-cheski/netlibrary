#include "iphdr.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* The second fragment from the diagram above: MF set, offset 185. */
	const uint8_t packet[20] = { 0x45, 0, 0x05, 0xdc, 0, 1, 0x20, 0xb9, 64, 17 };
	struct fragment_info info = read_fragment(packet);

	assert(!info.dont_fragment);
	assert(info.more_fragments);
	assert(info.offset == 1480);
	printf("data starts at byte %u, more fragments follow\n", info.offset);
	return 0;
}
