#include "dhcp_discover.c"

#include <assert.h>
#include <stdio.h>

static void print_bytes(const char *label, const uint8_t *bytes, int count)
{
	printf("%-8s", label);
	for (int i = 0; i < count; i++)
		printf(" %02x", bytes[i]);
	putchar('\n');
}

int main(void)
{
	const uint8_t mac[6] = { 0x00, 0x00, 0x5e, 0x00, 0x53, 0x10 };
	uint8_t message[DHCP_MIN_LEN];

	dhcp_discover(message, 0x3903f326, mac);
	print_bytes("start", message, 12);
	print_bytes("chaddr", message + 28, 6);
	print_bytes("options", message + 236, 13);

	/* The client has no address yet, and the end is padding. */
	for (int i = 12; i < 28; i++)
		assert(message[i] == 0);
	for (int i = 249; i < DHCP_MIN_LEN; i++)
		assert(message[i] == 0);
	return 0;
}
