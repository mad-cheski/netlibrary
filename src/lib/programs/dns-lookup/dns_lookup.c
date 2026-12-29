/* Asks a DNS server for the IPv4 addresses of a name.
 * Usage: ./dns_lookup <address of the server> <name> [port] */
#define _DEFAULT_SOURCE
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/random.h>
#include <sys/socket.h>
#include <sys/time.h>
#include <unistd.h>

#define HEADER_SIZE 12
#define MAX_MESSAGE 512 /* the limit of DNS over UDP */
#define MAX_NAME 253

static uint16_t read_u16(const uint8_t *p)
{
	return (uint16_t)(p[0] << 8 | p[1]);
}

/* Writes the question. Returns its size, or 0 if the name is not valid. */
static size_t write_question(uint8_t message[MAX_MESSAGE], uint16_t id, const char *name)
{
	const uint8_t header[HEADER_SIZE] = {
		(uint8_t)(id >> 8), (uint8_t)id,
		0x01, 0x00, /* please find the full answer */
		0, 1,	    /* one question */
	};
	const uint8_t type_and_class[] = { 0, 1, 0, 1 }; /* A, Internet */
	size_t size = HEADER_SIZE;

	if (strlen(name) > MAX_NAME)
		return 0;
	memcpy(message, header, HEADER_SIZE);

	while (*name != '\0') {
		size_t label = strcspn(name, "."); /* the part before the next dot */
		if (label == 0 || label > 63)
			return 0;
		message[size++] = (uint8_t)label;
		memcpy(message + size, name, label);
		size += label;
		name += label + (name[label] == '.');
	}
	message[size++] = 0; /* the end of the name */
	memcpy(message + size, type_and_class, sizeof type_and_class);
	return size + sizeof type_and_class;
}

/* Opens a UDP socket that only talks to one server. Returns -1 if it fails. */
static int open_socket(const struct sockaddr_in *server)
{
	const struct timeval timeout = { .tv_sec = 2 };
	int fd = socket(AF_INET, SOCK_DGRAM, 0);

	if (fd < 0)
		return -1;
	if (setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &timeout, sizeof timeout) < 0 ||
	    connect(fd, (const struct sockaddr *)server, sizeof *server) < 0) {
		close(fd);
		return -1;
	}
	return fd;
}

/* True if the reply has the ID and the question that we sent. */
static bool is_our_answer(const uint8_t *question, size_t question_size, const uint8_t *reply,
			  size_t reply_size)
{
	return reply_size >= question_size && read_u16(reply) == read_u16(question) &&
	       (reply[2] & 0x80) != 0 && /* a reply, not a question */
	       memcmp(reply + HEADER_SIZE, question + HEADER_SIZE, question_size - HEADER_SIZE) == 0;
}

/* Sends the question up to three times. Returns the size of the reply, or 0 if none arrived. */
static size_t ask(int fd, const uint8_t *question, size_t question_size, uint8_t reply[MAX_MESSAGE])
{
	for (int attempt = 0; attempt < 3; attempt++) {
		if (send(fd, question, question_size, 0) < 0)
			return 0;
		ssize_t size;
		while ((size = recv(fd, reply, MAX_MESSAGE, 0)) >= 0)
			if (is_our_answer(question, question_size, reply, (size_t)size))
				return (size_t)size;
	}
	return 0;
}

/* Returns where the name at this position ends, or 0 if it is not valid. */
static size_t skip_name(const uint8_t *reply, size_t size, size_t at)
{
	while (at < size) {
		if (reply[at] >= 0xc0) /* a pointer to an earlier name: two bytes, and nothing after it */
			return at + 2 <= size ? at + 2 : 0;
		if (reply[at] == 0)
			return at + 1;
		at += (size_t)reply[at] + 1;
	}
	return 0;
}

/* Prints the addresses, which start after the question. Returns how many there are, or -1 if the
 * reply is not valid. */
static int print_addresses(const uint8_t *reply, size_t size, size_t at)
{
	int found = 0;

	for (int left = read_u16(reply + 6); left > 0; left--) {
		at = skip_name(reply, size, at);
		if (at == 0 || size - at < 10)
			return -1;
		uint16_t type = read_u16(reply + at);
		uint32_t ttl = (uint32_t)read_u16(reply + at + 4) << 16 | read_u16(reply + at + 6);
		size_t length = read_u16(reply + at + 8);
		at += 10;
		if (length > size - at)
			return -1;

		if (type == 1 && length == 4) {
			printf("%d.%d.%d.%d, valid for %u seconds\n", reply[at], reply[at + 1], reply[at + 2],
			       reply[at + 3], ttl);
			found++;
		}
		at += length;
	}
	return found;
}

/* Prints the addresses, or the reason why there are none. */
static bool print_result(const uint8_t *reply, size_t size, size_t question_size, const char *name)
{
	int code = reply[3] & 0x0f;

	if (code == 3) {
		fprintf(stderr, "%s does not exist\n", name);
	} else if (code != 0) {
		fprintf(stderr, "the server cannot answer for %s\n", name);
	} else if (reply[2] & 0x02) {
		fprintf(stderr, "the answer is too long for UDP\n");
	} else {
		int found = print_addresses(reply, size, question_size);
		if (found < 0)
			fprintf(stderr, "the answer is not valid\n");
		if (found == 0)
			fprintf(stderr, "%s has no IPv4 address\n", name);
		return found > 0;
	}
	return false;
}

int main(int argc, char **argv)
{
	struct sockaddr_in server = { .sin_family = AF_INET };
	uint8_t question[MAX_MESSAGE], reply[MAX_MESSAGE];
	long port = argc > 3 ? strtol(argv[3], NULL, 10) : 53;
	uint16_t id;

	if (argc < 3 || inet_pton(AF_INET, argv[1], &server.sin_addr) != 1 || port < 1 || port > 65535) {
		fprintf(stderr, "usage: %s <IPv4 address of the server> <name> [port]\n", argv[0]);
		return 2;
	}
	server.sin_port = htons((uint16_t)port);
	if (getrandom(&id, sizeof id, 0) != sizeof id)
		return 1;
	size_t question_size = write_question(question, id, argv[2]);
	if (question_size == 0) {
		fprintf(stderr, "%s is not a valid name\n", argv[2]);
		return 2;
	}

	int fd = open_socket(&server);
	size_t reply_size = fd < 0 ? 0 : ask(fd, question, question_size, reply);
	if (fd >= 0)
		close(fd);
	if (reply_size == 0) {
		fprintf(stderr, "no answer from %s\n", argv[1]);
		return 1;
	}
	return print_result(reply, reply_size, question_size, argv[2]) ? 0 : 1;
}
