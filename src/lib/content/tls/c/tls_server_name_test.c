#include "tls_server_name.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	uint8_t hello[] = {
		1, 0, 0, 67, /* ClientHello, 67 bytes */
		0x03, 0x03, /* version */
		0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, /* random: 32 bytes, zero only here */
		0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
		0, /* no session ID */
		0, 2, 0x13, 0x01, /* one cipher suite */
		1, 0, /* no compression */
		0, 24, /* extensions */
		0, 0, 0, 20, /* server name */
		0, 18, 0, 0, 15, /* list, host name, 15 bytes */
		'w', 'w', 'w', '.', 'e', 'x', 'a', 'm', 'p', 'l', 'e', '.', 'c', 'o', 'm',
	};
	char name[TLS_MAX_NAME];

	assert(tls_server_name(hello, sizeof(hello), name));
	printf("%s\n", name);

	/* No shorter piece of the message is accepted. */
	for (size_t length = 0; length < sizeof(hello); length++)
		assert(!tls_server_name(hello, length, name));

	/* The same, but now the message claims to end there, so the lengths inside are the ones that lie. */
	for (size_t length = 4; length < sizeof(hello); length++) {
		hello[3] = (uint8_t)(length - 4);
		assert(!tls_server_name(hello, length, name));
	}
	hello[3] = sizeof(hello) - 4;

	/* A length that points outside its block. */
	hello[sizeof(hello) - 16] = 16;
	assert(!tls_server_name(hello, sizeof(hello), name));

	/* "www" followed by a zero is not the site www. */
	hello[sizeof(hello) - 16] = 15;
	hello[sizeof(hello) - 12] = 0;
	assert(!tls_server_name(hello, sizeof(hello), name));
	return 0;
}
