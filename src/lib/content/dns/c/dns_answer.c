#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define DNS_HEADER_LEN 12
#define DNS_FLAG_QR 0x8000
#define DNS_FLAG_TC 0x0200
#define DNS_RCODE_MASK 0x000f
#define DNS_TYPE_A 1
#define DNS_CLASS_IN 1

static uint16_t read_u16(const uint8_t *p)
{
	return (uint16_t)(p[0] << 8 | p[1]);
}

/* Moves the offset past a name. */
static bool dns_skip_name(const uint8_t *message, size_t length, size_t *offset)
{
	while (*offset < length) {
		uint8_t size = message[*offset];

		if (size >= 0xc0) { /* a pointer, which has two bytes and ends the name */
			*offset += 2;
			return *offset <= length;
		}
		if (size > 63)
			return false;
		*offset += (size_t)size + 1;
		if (size == 0)
			return true;
	}
	return false;
}

/* Copies the IPv4 addresses of a reply. Returns how many there are, at most max, or -1 if the
 * message is not a valid reply to the question with this ID. */
static int dns_ipv4_addresses(const uint8_t *message, size_t length, uint16_t id,
			      uint8_t addresses[][4], int max)
{
	size_t offset = DNS_HEADER_LEN;
	int found = 0;

	if (length < DNS_HEADER_LEN || read_u16(message) != id)
		return -1;
	uint16_t flags = read_u16(message + 2);
	if (!(flags & DNS_FLAG_QR) || (flags & (DNS_FLAG_TC | DNS_RCODE_MASK)))
		return -1;

	for (int i = read_u16(message + 4); i > 0; i--) { /* questions: name, type, class */
		if (!dns_skip_name(message, length, &offset) || length - offset < 4)
			return -1;
		offset += 4;
	}
	for (int i = read_u16(message + 6); i > 0; i--) { /* answers */
		if (!dns_skip_name(message, length, &offset) || length - offset < 10)
			return -1;
		const uint8_t *record = message + offset; /* type, class, TTL, data length */
		size_t data_length = read_u16(record + 8);
		offset += 10;
		if (data_length > length - offset)
			return -1;

		if (read_u16(record) == DNS_TYPE_A && read_u16(record + 2) == DNS_CLASS_IN &&
		    data_length == 4 && found < max)
			memcpy(addresses[found++], message + offset, 4);
		offset += data_length;
	}
	return found;
}
