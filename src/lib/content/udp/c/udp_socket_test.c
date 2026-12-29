#include "udp_socket.c"

#include <assert.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
	struct sockaddr_in client_address, server_address, from;
	socklen_t from_size = sizeof from;
	char buffer[8];

	int server = udp_open(0, &server_address);
	int client = udp_open(0, &client_address);
	assert(server >= 0 && client >= 0);

	const char *messages[] = { "hello", "too long for it", "UDP", "" };
	for (int i = 0; i < 4; i++) {
		size_t length = strlen(messages[i]);
		assert(sendto(client, messages[i], length, 0, (struct sockaddr *)&server_address,
			      sizeof server_address) == (ssize_t)length);
	}

	/* Four sends, so four receives, even though the server read nothing until now.
	 * After the one that is too long, the next receive returns the next datagram. */
	for (int i = 0; i < 4; i++) {
		ssize_t size = recvfrom(server, buffer, sizeof buffer, MSG_TRUNC,
					(struct sockaddr *)&from, &from_size);
		assert(size >= 0 && from.sin_port == client_address.sin_port);
		int kept = size < (ssize_t)sizeof buffer ? (int)size : (int)sizeof buffer;
		printf("%2zd bytes: \"%.*s\"%s\n", size, kept, buffer,
		       size > kept ? " (the rest is lost)" : "");
	}
	close(client);
	close(server);
	return 0;
}
