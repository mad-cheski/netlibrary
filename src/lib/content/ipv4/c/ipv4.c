#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define IPV4_MIN_HEADER_LEN 20

struct ipv4_header {
	size_t header_length; /* in bytes, options included */
	size_t total_length;
	bool dont_fragment;
	bool more_fragments;
	size_t fragment_offset; /* in bytes */
	uint8_t ttl;
	uint8_t protocol;
	uint32_t source;
	uint32_t destination;
};

static uint16_t read_u16(const uint8_t *p)
{
	return (uint16_t)(p[0] << 8 | p[1]);
}

static uint32_t read_u32(const uint8_t *p)
{
	return (uint32_t)read_u16(p) << 16 | read_u16(p + 2);
}

/* One's complement of the one's complement sum of all 16-bit words. */
static uint16_t internet_checksum(const uint8_t *data, size_t length)
{
	uint32_t sum = 0;

	for (; length > 1; data += 2, length -= 2)
		sum += read_u16(data);
	if (length == 1)
		sum += (uint32_t)data[0] << 8;
	while (sum >> 16)
		sum = (sum & 0xffff) + (sum >> 16);
	return (uint16_t)~sum;
}

/* Reads and checks a header. Returns false if the version, lengths or checksum are wrong. */
static bool ipv4_parse(const uint8_t *packet, size_t length, struct ipv4_header *out)
{
	if (length < IPV4_MIN_HEADER_LEN || packet[0] >> 4 != 4)
		return false;

	out->header_length = (size_t)(packet[0] & 0x0f) * 4;
	out->total_length = read_u16(packet + 2);
	if (out->header_length < IPV4_MIN_HEADER_LEN ||
	    out->total_length < out->header_length || out->total_length > length)
		return false;

	/* A correct header, checksum included, always sums to zero. */
	if (internet_checksum(packet, out->header_length) != 0)
		return false;

	uint16_t fragment = read_u16(packet + 6);
	out->dont_fragment = fragment & 0x4000;
	out->more_fragments = fragment & 0x2000;
	out->fragment_offset = (size_t)(fragment & 0x1fff) * 8;
	out->ttl = packet[8];
	out->protocol = packet[9];
	out->source = read_u32(packet + 12);
	out->destination = read_u32(packet + 16);
	return true;
}
