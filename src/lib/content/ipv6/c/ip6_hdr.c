#include <arpa/inet.h>
#include <netinet/ip6.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

/* Prints one line about a packet of at least 40 bytes. */
static void print_header(const uint8_t *packet)
{
	struct ip6_hdr ip;
	char source[INET6_ADDRSTRLEN], destination[INET6_ADDRSTRLEN];

	memcpy(&ip, packet, sizeof ip); /* safe even if packet is not aligned */
	inet_ntop(AF_INET6, &ip.ip6_src, source, sizeof source);
	inet_ntop(AF_INET6, &ip.ip6_dst, destination, sizeof destination);

	printf("%s > %s, flow 0x%05x, %u bytes, hop limit %u\n", source, destination,
	       (unsigned)(ntohl(ip.ip6_flow) & 0xfffff), ntohs(ip.ip6_plen) + 40u, ip.ip6_hlim);
}

/* Tells whether two texts are the same address, however they are written. */
static bool same_address(const char *a, const char *b)
{
	struct in6_addr first, second;

	return inet_pton(AF_INET6, a, &first) == 1 && inet_pton(AF_INET6, b, &second) == 1 &&
	       memcmp(&first, &second, sizeof first) == 0;
}
