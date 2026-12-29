#include "ip6_hdr.c"

#include <assert.h>

int main(void)
{
	const uint8_t packet[40] = {
		0x60, 0x01, 0x23, 0x45, 0, 16, 44, 64,
		0x20, 0x01, 0x0d, 0xb8, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0x10,
		0x20, 0x01, 0x0d, 0xb8, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0x07,
	};

	print_header(packet);

	assert(same_address("2001:DB8:0:0:0:0:2:1", "2001:db8::2:1"));
	assert(!same_address("2001:db8::2:1", "2001:db8::1:2"));
	assert(!same_address("2001:db8::2::1", "2001:db8::2:1")); /* "::" twice is invalid */
	return 0;
}
