#include <stdbool.h>
#include <stdint.h>
#include <string.h>

#define ARP_PACKET_LEN 28
#define ARP_REQUEST 1
#define ARP_REPLY 2

/* Writes a 16-bit value in network byte order, whatever the CPU uses. */
static void put_u16(uint8_t *p, uint16_t value)
{
	p[0] = (uint8_t)(value >> 8);
	p[1] = (uint8_t)value;
}

/* Builds "who has target_ip?" for IPv4 over Ethernet. */
static void arp_build_request(uint8_t packet[ARP_PACKET_LEN], const uint8_t sender_mac[6],
			      const uint8_t sender_ip[4], const uint8_t target_ip[4])
{
	put_u16(packet, 1);          /* hardware type: Ethernet */
	put_u16(packet + 2, 0x0800); /* protocol type: IPv4 */
	packet[4] = 6;               /* MAC address length */
	packet[5] = 4;               /* IPv4 address length */
	put_u16(packet + 6, ARP_REQUEST);
	memcpy(packet + 8, sender_mac, 6);
	memcpy(packet + 14, sender_ip, 4);
	memset(packet + 18, 0, 6);   /* target MAC: the unknown we ask for */
	memcpy(packet + 24, target_ip, 4);
}

/* Turns a request for my_ip into its reply, in place. Returns false, and leaves the
 * packet alone, if it is not a request or asks about another address. */
static bool arp_answer(uint8_t packet[ARP_PACKET_LEN], const uint8_t my_mac[6],
		       const uint8_t my_ip[4])
{
	/* Ethernet, IPv4, address lengths 6 and 4, operation: request. */
	static const uint8_t expected[8] = { 0, 1, 0x08, 0x00, 6, 4, 0, ARP_REQUEST };

	if (memcmp(packet, expected, sizeof expected) != 0 || memcmp(packet + 24, my_ip, 4) != 0)
		return false;

	memcpy(packet + 18, packet + 8, 10); /* sender becomes target */
	memcpy(packet + 8, my_mac, 6);
	memcpy(packet + 14, my_ip, 4);
	put_u16(packet + 6, ARP_REPLY);
	return true;
}
