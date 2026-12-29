#include "tcp_socket.c"

#include <arpa/inet.h>
#include <assert.h>
#include <netinet/in.h>
#include <stdio.h>
#include <unistd.h>

int main(void)
{
	struct sockaddr_in address = {
		.sin_family = AF_INET, /* port 0: the system picks a free one */
		.sin_addr.s_addr = htonl(INADDR_LOOPBACK),
	};
	socklen_t size = sizeof address;
	char buffer[11] = "";

	int listener = socket(AF_INET, SOCK_STREAM, 0);
	assert(bind(listener, (struct sockaddr *)&address, size) == 0);
	assert(listen(listener, 1) == 0);
	assert(getsockname(listener, (struct sockaddr *)&address, &size) == 0);

	/* The kernel completes the handshake, even before the server calls accept(). */
	int client = socket(AF_INET, SOCK_STREAM, 0);
	assert(connect(client, (struct sockaddr *)&address, size) == 0);
	int server = accept(listener, NULL, NULL);
	assert(server >= 0);

	/* Two sends, but the reader sees one stream and may cut it anywhere. */
	assert(send_all(client, "hello", 5));
	assert(send_all(client, "world", 5));
	assert(receive_all(server, buffer, 3));
	printf("first 3 bytes: %.3s\n", buffer);
	assert(receive_all(server, buffer, 7));
	printf("next 7 bytes: %.7s\n", buffer);

	/* After the client closes, there is nothing more to read. */
	close(client);
	assert(!receive_all(server, buffer, 1));
	close(server);
	close(listener);
	return 0;
}
