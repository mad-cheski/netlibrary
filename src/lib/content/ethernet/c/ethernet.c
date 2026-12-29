#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define ETH_ADDR_LEN 6
#define ETH_HEADER_LEN 14
#define ETH_TYPE_MIN 0x0600

struct eth_header {
	uint8_t destination[ETH_ADDR_LEN];
	uint8_t source[ETH_ADDR_LEN];
	uint16_t type;
};

/* Reads the header at the start of a frame. Returns false if the frame is too short. */
static bool eth_parse(const uint8_t *frame, size_t length, struct eth_header *out)
{
	if (length < ETH_HEADER_LEN)
		return false;

	memcpy(out->destination, frame, ETH_ADDR_LEN);
	memcpy(out->source, frame + ETH_ADDR_LEN, ETH_ADDR_LEN);
	out->type = (uint16_t)(frame[12] << 8 | frame[13]);
	return true;
}

/* True for an EtherType, false for an IEEE 802.3 payload length. */
static bool eth_has_ethertype(const struct eth_header *header)
{
	return header->type >= ETH_TYPE_MIN;
}

/* True for multicast and broadcast addresses. */
static bool eth_is_group(const uint8_t address[ETH_ADDR_LEN])
{
	return address[0] & 0x01;
}
