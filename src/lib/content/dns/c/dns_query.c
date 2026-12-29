#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define DNS_HEADER_LEN 12
#define DNS_MAX_LABEL 63
#define DNS_MAX_NAME 255
#define DNS_FLAG_RD 0x0100
#define DNS_CLASS_IN 1

static void write_u16(uint8_t *p, uint16_t value)
{
	p[0] = (uint8_t)(value >> 8);
	p[1] = (uint8_t)value;
}

/* Writes a name such as "www.example.com". Returns its size in bytes, or 0 if it is invalid. */
static size_t dns_write_name(uint8_t out[DNS_MAX_NAME], const char *name)
{
	size_t size = 0;

	while (*name != '\0') {
		size_t label = strcspn(name, ".");
		/* The 2 is for the length of this label and the zero at the end. */
		if (label == 0 || label > DNS_MAX_LABEL || size + label + 2 > DNS_MAX_NAME)
			return 0;

		out[size] = (uint8_t)label;
		memcpy(out + size + 1, name, label);
		size += label + 1;
		name += label;
		if (*name == '.')
			name++;
	}
	out[size] = 0;
	return size + 1;
}

/* Builds a question. Returns its size in bytes, or 0 if the name is invalid. */
static size_t dns_query(uint8_t message[DNS_HEADER_LEN + DNS_MAX_NAME + 4], uint16_t id,
			const char *name, uint16_t type)
{
	memset(message, 0, DNS_HEADER_LEN);
	write_u16(message, id);
	write_u16(message + 2, DNS_FLAG_RD);
	write_u16(message + 4, 1); /* one question */

	size_t name_size = dns_write_name(message + DNS_HEADER_LEN, name);
	if (name_size == 0)
		return 0;

	uint8_t *end = message + DNS_HEADER_LEN + name_size;
	write_u16(end, type);
	write_u16(end + 2, DNS_CLASS_IN);
	return DNS_HEADER_LEN + name_size + 4;
}
