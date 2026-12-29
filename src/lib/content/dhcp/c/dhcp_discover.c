#include <stdint.h>
#include <string.h>

#define DHCP_MIN_LEN 300

/* Builds a DISCOVER message for Ethernet. Send it to 255.255.255.255, from port 68 to 67. */
static void dhcp_discover(uint8_t message[DHCP_MIN_LEN], uint32_t id, const uint8_t mac[6])
{
	static const uint8_t options[] = {
		99, 130, 83, 99, /* cookie */
		53, 1,	 1,	 /* message type: DISCOVER */
		55, 3,	 1,  3, 6, /* please send: subnet mask, router, DNS servers */
		255,		 /* end */
	};

	memset(message, 0, DHCP_MIN_LEN);
	message[0] = 1; /* request */
	message[1] = 1; /* Ethernet */
	message[2] = 6; /* length of a MAC address */
	message[4] = (uint8_t)(id >> 24);
	message[5] = (uint8_t)(id >> 16);
	message[6] = (uint8_t)(id >> 8);
	message[7] = (uint8_t)id;
	message[10] = 0x80; /* broadcast flag: please reply by broadcast */
	memcpy(message + 28, mac, 6);
	memcpy(message + 236, options, sizeof options);
}
