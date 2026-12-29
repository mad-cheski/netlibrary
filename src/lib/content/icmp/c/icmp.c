#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define ICMP_HEADER_LEN 8
#define ICMP_TYPE_ECHO_REPLY 0
#define ICMP_TYPE_ECHO 8

static void put_u16(uint8_t *p, uint16_t value)
{
	p[0] = (uint8_t)(value >> 8);
	p[1] = (uint8_t)value;
}

/* The same checksum IPv4 uses, here over the whole ICMP message. */
static uint16_t internet_checksum(const uint8_t *data, size_t length)
{
	uint32_t sum = 0;

	for (; length > 1; data += 2, length -= 2)
		sum += (uint32_t)(data[0] << 8 | data[1]);
	if (length == 1)
		sum += (uint32_t)data[0] << 8;
	while (sum >> 16)
		sum = (sum & 0xffff) + (sum >> 16);
	return (uint16_t)~sum;
}

/* Builds an echo request. Returns its length, or 0 if it does not fit in the buffer. */
static size_t icmp_build_echo(uint8_t *buffer, size_t capacity, uint16_t id, uint16_t sequence,
			      const uint8_t *data, size_t data_length)
{
	if (capacity < ICMP_HEADER_LEN || data_length > capacity - ICMP_HEADER_LEN)
		return 0;

	size_t length = ICMP_HEADER_LEN + data_length;
	buffer[0] = ICMP_TYPE_ECHO;
	buffer[1] = 0;
	put_u16(buffer + 2, 0); /* zero while the checksum is calculated */
	put_u16(buffer + 4, id);
	put_u16(buffer + 6, sequence);
	memcpy(buffer + ICMP_HEADER_LEN, data, data_length);
	put_u16(buffer + 2, internet_checksum(buffer, length));
	return length;
}

/* Checks that a received message is a valid reply to the given request. */
static bool icmp_is_reply_to(const uint8_t *reply, size_t reply_length, const uint8_t *request,
			     size_t request_length)
{
	/* A reply returns all the data, so its length must match. Checking this first
	 * also keeps memcmp from reading past the end of the shorter buffer. */
	if (reply_length != request_length || reply_length < ICMP_HEADER_LEN)
		return false;

	return reply[0] == ICMP_TYPE_ECHO_REPLY && reply[1] == 0 &&
	       internet_checksum(reply, reply_length) == 0 &&
	       memcmp(reply + 4, request + 4, reply_length - 4) == 0;
}
