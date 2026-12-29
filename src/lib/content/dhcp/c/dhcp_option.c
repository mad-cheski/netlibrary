#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define DHCP_COOKIE_OFFSET 236
#define DHCP_OPTIONS_OFFSET 240

enum { OPTION_PAD = 0, OPTION_MESSAGE_TYPE = 53, OPTION_END = 255 };

/* Finds an option in a DHCP message. Returns its value and stores the length, or returns NULL. */
static const uint8_t *dhcp_find_option(const uint8_t *message, size_t size, uint8_t code,
				       uint8_t *length)
{
	static const uint8_t cookie[4] = { 99, 130, 83, 99 };

	if (size < DHCP_OPTIONS_OFFSET ||
	    memcmp(message + DHCP_COOKIE_OFFSET, cookie, sizeof cookie) != 0)
		return NULL;

	size_t offset = DHCP_OPTIONS_OFFSET;
	while (offset < size && message[offset] != OPTION_END) {
		if (message[offset] == OPTION_PAD) {
			offset++;
			continue;
		}
		if (size - offset < 2 || message[offset + 1] > size - offset - 2)
			return NULL;
		if (message[offset] == code) {
			*length = message[offset + 1];
			return message + offset + 2;
		}
		offset += (size_t)message[offset + 1] + 2;
	}
	return NULL;
}

/* Returns the message type, such as 5 for ACK, or 0 if there is none. */
static int dhcp_message_type(const uint8_t *message, size_t size)
{
	uint8_t length;
	const uint8_t *value = dhcp_find_option(message, size, OPTION_MESSAGE_TYPE, &length);

	return value != NULL && length == 1 ? value[0] : 0;
}
