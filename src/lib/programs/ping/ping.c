/* Measures how long a computer takes to answer. For Linux. Usage: ./ping <host> */
#define _DEFAULT_SOURCE
#include <arpa/inet.h>
#include <netdb.h>
#include <netinet/ip_icmp.h>
#include <stdbool.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/time.h>
#include <time.h>
#include <unistd.h>

#define COUNT 4

/* Finds the IPv4 address of a host. */
static bool find_address(const char *host, struct sockaddr_in *address)
{
	const struct addrinfo hints = { .ai_family = AF_INET, .ai_socktype = SOCK_DGRAM };
	struct addrinfo *found;

	int error = getaddrinfo(host, NULL, &hints, &found);
	if (error != 0) {
		fprintf(stderr, "%s: %s\n", host, gai_strerror(error));
		return false;
	}
	memcpy(address, found->ai_addr, sizeof *address);
	freeaddrinfo(found);
	return true;
}

/* Opens a socket for ICMP that waits at most one second for each answer. */
static int open_socket(void)
{
	const struct timeval timeout = { .tv_sec = 1 };
	int fd = socket(AF_INET, SOCK_DGRAM, IPPROTO_ICMP);

	if (fd >= 0 && setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &timeout, sizeof timeout) < 0) {
		close(fd);
		return -1;
	}
	return fd;
}

/* A clock that never jumps, unlike the time of day. */
static double now_ms(void)
{
	struct timespec t;

	clock_gettime(CLOCK_MONOTONIC, &t);
	return (double)t.tv_sec * 1e3 + (double)t.tv_nsec / 1e6;
}

/* Sends one request and waits for its answer. Returns the time in milliseconds, or -1. */
static double ping_once(int fd, const struct sockaddr_in *address, uint16_t sequence)
{
	const struct icmphdr request = { .type = ICMP_ECHO, .un.echo.sequence = htons(sequence) };
	struct icmphdr reply;
	double start = now_ms();

	if (sendto(fd, &request, sizeof request, 0, (const struct sockaddr *)address, sizeof *address) < 0)
		return -1;
	while (recv(fd, &reply, sizeof reply, 0) == sizeof reply)
		if (reply.type == ICMP_ECHOREPLY && reply.un.echo.sequence == htons(sequence))
			return now_ms() - start;
	return -1; /* the second is over */
}

int main(int argc, char **argv)
{
	struct sockaddr_in address;
	char text[INET_ADDRSTRLEN];
	int answers = 0;

	if (argc != 2) {
		fprintf(stderr, "usage: %s <host>\n", argv[0]);
		return 2;
	}
	if (!find_address(argv[1], &address))
		return 1;
	int fd = open_socket();
	if (fd < 0) {
		perror("cannot open the socket");
		return 1;
	}
	inet_ntop(AF_INET, &address.sin_addr, text, sizeof text);

	for (uint16_t sequence = 1; sequence <= COUNT; sequence++) {
		double time = ping_once(fd, &address, sequence);
		if (time < 0) {
			printf("%s, request %d: no answer\n", text, sequence);
		} else {
			printf("%s, request %d: %.2f ms\n", text, sequence, time);
			answers++;
		}
		if (sequence < COUNT)
			sleep(1);
	}
	close(fd);
	printf("%d of %d answered\n", answers, COUNT);
	return answers > 0 ? 0 : 1;
}
