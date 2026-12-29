#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define IPV6_HEADER_LEN 40

enum {
	NEXT_HOP_BY_HOP = 0,
	NEXT_ROUTING = 43,
	NEXT_FRAGMENT = 44,
	NEXT_AUTHENTICATION = 51,
	NEXT_DESTINATION_OPTIONS = 60,
};

struct ipv6_header {
	uint8_t traffic_class;
	uint32_t flow_label;
	size_t payload_length; /* extension headers included */
	uint8_t next_header;
	uint8_t hop_limit;
	const uint8_t *source; /* 16 bytes, inside the packet */
	const uint8_t *destination;
};

static uint16_t read_u16(const uint8_t *p)
{
	return (uint16_t)(p[0] << 8 | p[1]);
}

static bool is_extension(uint8_t next)
{
	return next == NEXT_HOP_BY_HOP || next == NEXT_ROUTING || next == NEXT_FRAGMENT ||
	       next == NEXT_AUTHENTICATION || next == NEXT_DESTINATION_OPTIONS;
}

/* Returns false if the version is wrong or the packet is shorter than it claims. */
static bool ipv6_parse(const uint8_t *packet, size_t length, struct ipv6_header *out)
{
	if (length < IPV6_HEADER_LEN || packet[0] >> 4 != 6)
		return false;

	out->traffic_class = (uint8_t)(packet[0] << 4 | packet[1] >> 4);
	out->flow_label = (uint32_t)(packet[1] & 0x0f) << 16 | read_u16(packet + 2);
	out->payload_length = read_u16(packet + 4);
	out->next_header = packet[6];
	out->hop_limit = packet[7];
	out->source = packet + 8;
	out->destination = packet + 24;
	return out->payload_length <= length - IPV6_HEADER_LEN;
}

struct ipv6_payload {
	uint8_t protocol; /* first value that is not one of the extension headers above */
	const uint8_t *data;
	size_t length; /* may be zero */
	bool more_fragments; /* the rest of the data is in other packets */
};

/* Follows the extension headers of a parsed packet. Returns false if the chain is broken
 * or if this is a later fragment, which does not contain the start of the payload. */
static bool ipv6_find_payload(const uint8_t *packet, const struct ipv6_header *header,
			      struct ipv6_payload *out)
{
	const uint8_t *at = packet + IPV6_HEADER_LEN;
	size_t left = header->payload_length;
	uint8_t next = header->next_header;
	bool more_fragments = false;

	while (is_extension(next)) {
		if (left < 8)
			return false;
		if (next == NEXT_HOP_BY_HOP && at != packet + IPV6_HEADER_LEN)
			return false; /* only allowed right after the IPv6 header */

		size_t size = 8;
		if (next == NEXT_FRAGMENT) {
			uint16_t bits = read_u16(at + 2);
			if (bits >> 3 != 0)
				return false; /* offset above zero: a later fragment */
			more_fragments = bits & 1;
		} else if (next == NEXT_AUTHENTICATION) {
			size = (at[1] + (size_t)2) * 4; /* the exception: units of 4 bytes */
		} else {
			size = (at[1] + (size_t)1) * 8;
		}
		if (left < size)
			return false;

		next = at[0];
		at += size;
		left -= size;
	}
	*out = (struct ipv6_payload){ next, at, left, more_fragments };
	return true;
}
