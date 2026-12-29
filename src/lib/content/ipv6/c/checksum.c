#include <stddef.h>
#include <stdint.h>

static uint32_t add_words(uint32_t sum, const uint8_t *data, size_t length)
{
	for (; length > 1; data += 2, length -= 2)
		sum += (uint32_t)(data[0] << 8 | data[1]);
	if (length == 1)
		sum += (uint32_t)data[0] << 8;
	return sum;
}

/* Checksum of a TCP, UDP or ICMPv6 message of up to 65,535 bytes. The result is zero for a
 * received message, checksum field included, if it arrived intact. UDP has two extra rules. */
static uint16_t ipv6_checksum(const uint8_t source[16], const uint8_t destination[16],
			      uint8_t protocol, const uint8_t *message, uint16_t length)
{
	/* The pseudo-header: both addresses, the length and the protocol. */
	uint32_t sum = add_words(0, source, 16);
	sum = add_words(sum, destination, 16);
	sum += length;
	sum += protocol;

	sum = add_words(sum, message, length);
	while (sum >> 16)
		sum = (sum & 0xffff) + (sum >> 16);
	return (uint16_t)~sum;
}
