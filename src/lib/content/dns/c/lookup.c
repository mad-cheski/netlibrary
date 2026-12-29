#define _DEFAULT_SOURCE
#include <netdb.h>
#include <stdio.h>
#include <sys/socket.h>

/* Prints every address of a host. Returns how many there are, or -1 if the lookup failed. */
static int print_addresses(const char *host, const char *service)
{
	const struct addrinfo hints = {
		.ai_family = AF_UNSPEC,	    /* both IPv4 and IPv6 */
		.ai_socktype = SOCK_STREAM, /* without this, each address appears more than once */
	};
	struct addrinfo *list;
	int count = 0;

	int error = getaddrinfo(host, service, &hints, &list);
	if (error != 0) {
		fprintf(stderr, "%s: %s\n", host, gai_strerror(error)); /* not errno */
		return -1;
	}

	for (const struct addrinfo *entry = list; entry != NULL; entry = entry->ai_next) {
		char address[NI_MAXHOST];
		if (getnameinfo(entry->ai_addr, entry->ai_addrlen, address, sizeof address, NULL, 0,
				NI_NUMERICHOST) != 0)
			continue;
		printf("%s %s\n", entry->ai_family == AF_INET6 ? "IPv6" : "IPv4", address);
		count++;
	}
	freeaddrinfo(list);
	return count;
}
