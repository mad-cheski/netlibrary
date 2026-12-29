/* Downloads a page and prints everything the server sends.
 * Usage: ./http_get <host> [path] [port] */
#define _DEFAULT_SOURCE
#include <netdb.h>
#include <stdbool.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

/* Asks for the addresses of a host. Returns NULL if there are none. */
static struct addrinfo *find_addresses(const char *host, const char *port)
{
	const struct addrinfo hints = {
		.ai_family = AF_UNSPEC,	    /* IPv4 or IPv6 */
		.ai_socktype = SOCK_STREAM, /* TCP */
	};
	struct addrinfo *addresses = NULL;

	int error = getaddrinfo(host, port, &hints, &addresses);
	if (error != 0)
		fprintf(stderr, "%s: %s\n", host, gai_strerror(error));
	return addresses;
}

/* Tries each address until one answers. Returns a connected socket, or -1. */
static int open_connection(const struct addrinfo *addresses)
{
	for (const struct addrinfo *a = addresses; a != NULL; a = a->ai_next) {
		int fd = socket(a->ai_family, a->ai_socktype, a->ai_protocol);
		if (fd < 0)
			continue;
		if (connect(fd, a->ai_addr, a->ai_addrlen) == 0)
			return fd;
		close(fd);
	}
	fprintf(stderr, "nobody answered\n");
	return -1;
}

/* Writes the text of the request. Returns its length, or 0 if it is not valid. */
static size_t write_request(char *text, size_t size, const char *host, const char *path)
{
	/* A space or a line break would change the meaning of the request. */
	if (path[0] != '/' || strpbrk(path, " \r\n") || strpbrk(host, " \r\n"))
		return 0;

	int length = snprintf(text, size,
			      "GET %s HTTP/1.1\r\n"
			      "Host: %s\r\n"
			      "Connection: close\r\n"
			      "\r\n",
			      path, host);
	return length > 0 && (size_t)length < size ? (size_t)length : 0;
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

/* Prints what arrives until the server closes the connection. */
static bool print_answer(int fd)
{
	char buffer[4096];
	ssize_t received;

	while ((received = recv(fd, buffer, sizeof buffer, 0)) > 0)
		fwrite(buffer, 1, (size_t)received, stdout);
	return received == 0; /* zero is the end, less than zero is an error */
}

int main(int argc, char **argv)
{
	if (argc < 2) {
		fprintf(stderr, "usage: %s <host> [path] [port]\n", argv[0]);
		return 2;
	}
	const char *host = argv[1];
	const char *path = argc > 2 ? argv[2] : "/";
	const char *port = argc > 3 ? argv[3] : "80";

	char request[1024];
	size_t length = write_request(request, sizeof request, host, path);
	if (length == 0) {
		fprintf(stderr, "the host or the path is not valid\n");
		return 2;
	}

	struct addrinfo *addresses = find_addresses(host, port);
	if (addresses == NULL)
		return 1;
	int fd = open_connection(addresses);
	freeaddrinfo(addresses);
	if (fd < 0)
		return 1;

	bool worked = send_all(fd, request, length) && print_answer(fd);
	if (!worked)
		perror("the connection failed");
	close(fd);
	return worked ? 0 : 1;
}
