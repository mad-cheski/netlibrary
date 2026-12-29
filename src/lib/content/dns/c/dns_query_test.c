#include "dns_query.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	uint8_t message[DNS_HEADER_LEN + DNS_MAX_NAME + 4];
	char name[300];

	size_t size = dns_query(message, 0x1a2b, "www.example.com", 1);
	for (size_t i = 0; i < size; i++)
		printf("%02x%c", message[i], i % 12 == 11 || i == size - 1 ? '\n' : ' ');

	/* A dot at the end is the root, so the name is the same. */
	assert(dns_query(message, 0x1a2b, "www.example.com.", 1) == size);

	/* An empty label, and one with 64 characters. */
	assert(dns_query(message, 1, "www..com", 1) == 0);
	memset(name, 'a', 64);
	name[64] = '\0';
	assert(dns_query(message, 1, name, 1) == 0);

	/* The longest name has 253 characters, which take 255 bytes. */
	for (int i = 0; i < 254; i++)
		name[i] = i % 2 ? '.' : 'a';
	name[253] = '\0';
	assert(dns_query(message, 1, name, 1) == sizeof message);
	memcpy(name + 252, "aa", 3);
	assert(dns_query(message, 1, name, 1) == 0);
	return 0;
}
