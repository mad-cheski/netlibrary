#define _DEFAULT_SOURCE /* makes the library define IP_DF, IP_MF and IP_OFFMASK */
#include <arpa/inet.h>
#include <netinet/ip.h>
#include <stdbool.h>
#include <stdint.h>
#include <string.h>

struct fragment_info {
	bool dont_fragment;
	bool more_fragments;
	unsigned int offset; /* in bytes */
};

/* The same three values, read through the header struct from the C library. */
static struct fragment_info read_fragment(const uint8_t *packet)
{
	struct iphdr ip;

	memcpy(&ip, packet, sizeof ip); /* safe even if packet is not aligned */
	uint16_t bits = ntohs(ip.frag_off);

	return (struct fragment_info){
		.dont_fragment = bits & IP_DF,
		.more_fragments = bits & IP_MF,
		.offset = (bits & IP_OFFMASK) * 8u,
	};
}
