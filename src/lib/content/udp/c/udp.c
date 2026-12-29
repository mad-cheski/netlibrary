#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define UDP_HEADER_LEN 8
#define IPPROTO_NUMBER_UDP 17

struct udp_datagram {
	uint16_t source_port;
	uint16_t destination_port;
	uint16_t length; /* header included */
	const uint8_t *data;
	size_t data_length;
};

static uint16_t read_u16(const uint8_t *p)
{
	return (uint16_t)(p[0] << 8 | p[1]);
}

static uint32_t add_words(uint32_t sum, const uint8_t *data, size_t length)
{
	for (; length > 1; data += 2, length -= 2)
		sum += read_u16(data);
	if (length == 1)
		sum += (uint32_t)data[0] << 8;
	return sum;
}

/* Reads a datagram from the payload of an IP packet. */
static bool udp_parse(const uint8_t *payload, size_t size, struct udp_datagram *out)
{
	if (size < UDP_HEADER_LEN)
		return false;

	out->source_port = read_u16(payload);
	out->destination_port = read_u16(payload + 2);
	out->length = read_u16(payload + 4);
	if (out->length < UDP_HEADER_LEN || out->length > size)
		return false;

	out->data = payload + UDP_HEADER_LEN;
	out->data_length = out->length - (size_t)UDP_HEADER_LEN;
	return true;
}

/* Verifies a parsed datagram that arrived over IPv4. */
static bool udp_checksum_ok(const uint8_t *payload, uint16_t length, const uint8_t source[4],
			    const uint8_t destination[4])
{
	if (read_u16(payload + 6) == 0)
		return true; /* the sender did not calculate one */

	uint32_t sum = add_words(0, source, 4);
	sum = add_words(sum, destination, 4);
	sum += IPPROTO_NUMBER_UDP;
	sum += length;
	sum = add_words(sum, payload, length);
	while (sum >> 16)
		sum = (sum & 0xffff) + (sum >> 16);
	return sum == 0xffff;
}
