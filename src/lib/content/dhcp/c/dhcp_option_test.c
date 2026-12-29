#include "dhcp_option.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* An ACK with a lease of 86400 seconds and the router 192.0.2.1. */
	static const uint8_t options[] = {
		99, 130, 83, 99, 53, 1, 5, 0, 51, 4, 0x00, 0x01, 0x51, 0x80, 3, 4, 192, 0, 2, 1, 255,
	};
	uint8_t message[DHCP_COOKIE_OFFSET + sizeof options] = { 2, 1, 6 };
	uint8_t length = 0;
	memcpy(message + DHCP_COOKIE_OFFSET, options, sizeof options);

	printf("type %d\n", dhcp_message_type(message, sizeof message));

	const uint8_t *router = dhcp_find_option(message, sizeof message, 3, &length);
	assert(router != NULL && length == 4); /* always check the length before you read */
	printf("router %d.%d.%d.%d\n", router[0], router[1], router[2], router[3]);

	assert(dhcp_find_option(message, sizeof message, 6, &length) == NULL);

	/* Cut in the middle of the router, and then before the options. */
	assert(dhcp_find_option(message, sizeof message - 2, 3, &length) == NULL);
	assert(dhcp_message_type(message, 100) == 0);

	/* Without the cookie, what follows is not a list of options. */
	message[DHCP_COOKIE_OFFSET] = 0;
	assert(dhcp_message_type(message, sizeof message) == 0);
	return 0;
}
