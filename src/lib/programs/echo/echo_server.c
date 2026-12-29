/* Sends back everything it receives. Usage: ./echo_server <port> */
#define _DEFAULT_SOURCE
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/socket.h>
#include <unistd.h>

/* Opens a socket that waits for clients on this computer. Returns -1 if the port is not free. */
static int listen_on(uint16_t port)
{
	const struct sockaddr_in address = {
		.sin_family = AF_INET,
		.sin_port = htons(port),
		.sin_addr.s_addr = htonl(INADDR_LOOPBACK), /* 127.0.0.1 */
	};
	int fd = socket(AF_INET, SOCK_STREAM, 0);
	if (fd < 0)
		return -1;

	/* Without this, restarting the server can fail for a minute. */
	int yes = 1;
	setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof yes);

	if (bind(fd, (const struct sockaddr *)&address, sizeof address) < 0 || listen(fd, 16) < 0) {
		close(fd);
		return -1;
	}
	return fd;
}

/* send() may take only part of the data, so repeat until nothing is left. */
static bool send_all(int fd, const char *data, size_t length)
{
	while (length > 0) {
		ssize_t sent = send(fd, data, length, MSG_NOSIGNAL);
		if (sent < 0)
			return false;
		data += sent;
		length -= (size_t)sent;
	}
	return true;
}

/* Returns when the client closes the connection. */
static void echo(int client)
{
	char buffer[4096];
	ssize_t received;

	while ((received = recv(client, buffer, sizeof buffer, 0)) > 0)
		if (!send_all(client, buffer, (size_t)received))
			return;
}

int main(int argc, char **argv)
{
	long port = argc == 2 ? strtol(argv[1], NULL, 10) : 0;
	if (port < 1 || port > 65535) {
		fprintf(stderr, "usage: %s <port from 1 to 65535>\n", argv[0]);
		return 2;
	}
	int server = listen_on((uint16_t)port);
	if (server < 0) {
		perror("cannot use this port");
		return 1;
	}
	setvbuf(stdout, NULL, _IOLBF, 0); /* show each line at once, even in a file */
	printf("waiting on port %ld\n", port);

	for (;;) {
		struct sockaddr_in from;
		socklen_t size = sizeof from;
		int client = accept(server, (struct sockaddr *)&from, &size);
		if (client < 0) {
			perror("accept");
			return 1;
		}
		printf("client on port %d arrived\n", ntohs(from.sin_port));
		echo(client);
		close(client);
		printf("client on port %d left\n", ntohs(from.sin_port));
	}
}
