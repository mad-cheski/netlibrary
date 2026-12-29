#include <stdint.h>
#include <string.h>

#define ND_SOLICIT_LEN 32
#define ND_TYPE_SOLICIT 135
#define ND_OPTION_SOURCE_MAC 1

/* The group to ask: ff02::1:ff followed by the last 24 bits of the target. */
static void solicited_node_group(const uint8_t target[16], uint8_t group[16])
{
	static const uint8_t prefix[13] = { 0xff, 0x02, [11] = 0x01, [12] = 0xff };

	memcpy(group, prefix, sizeof prefix);
	memcpy(group + 13, target + 13, 3);
}

/* The Ethernet address of a group: 33-33 followed by its last 32 bits. */
static void multicast_mac(const uint8_t group[16], uint8_t mac[6])
{
	mac[0] = 0x33;
	mac[1] = 0x33;
	memcpy(mac + 2, group + 12, 4);
}

/* Asks who has the target address. The checksum is left at zero. */
static void nd_solicit(uint8_t message[ND_SOLICIT_LEN], const uint8_t target[16],
		       const uint8_t my_mac[6])
{
	memset(message, 0, ND_SOLICIT_LEN);
	message[0] = ND_TYPE_SOLICIT;
	memcpy(message + 8, target, 16);
	message[24] = ND_OPTION_SOURCE_MAC;
	message[25] = 1; /* length of the option: one unit of 8 bytes */
	memcpy(message + 26, my_mac, 6);
}
