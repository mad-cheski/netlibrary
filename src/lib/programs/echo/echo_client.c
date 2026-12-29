/* Sends each line you type and prints what comes back. Usage: ./echo_client <port> */
#define _DEFAULT_SOURCE
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

/* Connects to a server on this computer. Returns -1 if nobody is listening. */
static int connect_to(uint16_t port)
{
	const struct sockaddr_in address = {
		.sin_family = AF_INET,
		.sin_port = htons(port),
		.sin_addr.s_addr = htonl(INADDR_LOOPBACK),
	};
	int fd = socket(AF_INET, SOCK_STREAM, 0);

	if (fd >= 0 && connect(fd, (const struct sockaddr *)&address, sizeof address) < 0) {
		close(fd);
		return -1;
	}
	return fd;
}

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

/* recv() may return only part of the line, so repeat until all of it is here. */
static bool receive_all(int fd, char *data, size_t length)
{
	while (length > 0) {
		ssize_t received = recv(fd, data, length, 0);
		if (received <= 0)
			return false;
		data += received;
		length -= (size_t)received;
	}
	return true;
}

int main(int argc, char **argv)
{
	long port = argc == 2 ? strtol(argv[1], NULL, 10) : 0;
	if (port < 1 || port > 65535) {
		fprintf(stderr, "usage: %s <port from 1 to 65535>\n", argv[0]);
		return 2;
	}
	int fd = connect_to((uint16_t)port);
	if (fd < 0) {
		perror("cannot connect");
		return 1;
	}

	char line[1024];
	while (fgets(line, sizeof line, stdin)) {
		size_t length = strlen(line);
		if (!send_all(fd, line, length) || !receive_all(fd, line, length)) {
			fprintf(stderr, "the server is gone\n");
			close(fd);
			return 1;
		}
		printf("echo: %s", line);
	}
	close(fd);
	return 0;
}
