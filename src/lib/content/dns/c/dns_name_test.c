#include "dns_name.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* "www.example.com" at 0, then "mail" and a pointer to byte 4, where "example" starts. */
	uint8_t message[] = "\3www\7example\3com\0\4mail\300\4";
	const size_t length = sizeof message - 1;
	char text[DNS_MAX_TEXT];

	assert(dns_read_name(message, length, 0, text) == 17);
	puts(text);
	assert(dns_read_name(message, length, 17, text) == length);
	puts(text);

	/* A pointer to itself, one that leads forward, and a message that is cut. */
	message[length - 1] = 22;
	assert(dns_read_name(message, length, 22, text) == 0);
	assert(dns_read_name(message, length, 17, text) == 0);
	assert(dns_read_name(message, 10, 0, text) == 0);

	/* A character that could confuse whoever prints the name. */
	message[1] = '\n';
	assert(dns_read_name(message, length, 0, text) == 0);
	return 0;
}
