#include "nd_options.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* From a router advertisement: an option of unknown type 200, then MTU (5). */
	uint8_t options[16] = {
		200, 1, 0, 0, 0, 0, 0, 0,
		5,   1, 0, 0, 0, 0, 0x05, 0xdc,
	};

	assert(nd_options_valid(options, sizeof options));
	const uint8_t *mtu = nd_find_option(options, sizeof options, 5);
	assert(mtu == options + 8);
	printf("MTU %u\n", (unsigned)(mtu[6] << 8 | mtu[7]));
	assert(nd_find_option(options, sizeof options, 1) == NULL);

	/* A length of zero, one that is too large, and an option cut in half. */
	options[9] = 0;
	assert(!nd_options_valid(options, sizeof options));
	options[9] = 2;
	assert(!nd_options_valid(options, sizeof options));
	options[9] = 1;
	assert(!nd_options_valid(options, 12));
	return 0;
}
