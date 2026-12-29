#include <ctype.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define DNS_MAX_TEXT 254 /* 253 characters and the end of the string */

/* Reads the name at an offset, as text with dots. Returns the offset of what follows the name,
 * or 0 if the name is invalid. Accepts only the characters used in host names. */
static size_t dns_read_name(const uint8_t *message, size_t length, size_t offset,
			    char text[DNS_MAX_TEXT])
{
	size_t next = 0;       /* where the caller continues, known at the first pointer */
	size_t limit = offset; /* every pointer must lead to somewhere before this */
	size_t used = 0;

	while (offset < length) {
		uint8_t size = message[offset++];

		if (size >= 0xc0) { /* a pointer */
			if (offset >= length)
				return 0;
			size_t target = (size_t)(size & 0x3f) << 8 | message[offset++];
			if (target >= limit)
				return 0;
			if (next == 0)
				next = offset;
			limit = target;
			offset = target;
			continue;
		}
		if (size == 0) { /* the end of the name */
			text[used] = '\0';
			return next != 0 ? next : offset;
		}

		size_t dot = used > 0;
		if (size > 63 || size > length - offset || used + dot + size >= DNS_MAX_TEXT)
			return 0;
		if (dot)
			text[used++] = '.';
		for (; size > 0; size--) {
			uint8_t c = message[offset++];
			if (c >= 0x80 || (!isalnum(c) && c != '-' && c != '_'))
				return 0;
			text[used++] = (char)c;
		}
	}
	return 0;
}
