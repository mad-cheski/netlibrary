/* A minimal ping for Linux. Usage: ./ping 127.0.0.1 */
#define _DEFAULT_SOURCE
#include <arpa/inet.h>
#include <netinet/ip_icmp.h>
#include <stdio.h>
#include <sys/socket.h>
#include <sys/time.h>
#include <time.h>
#include <unistd.h>

static double now_ms(void)
{
	struct timespec t;

	clock_gettime(CLOCK_MONOTONIC, &t);
	return (double)t.tv_sec * 1e3 + (double)t.tv_nsec / 1e6;
}

int main(int argc, char **argv)
{
	struct sockaddr_in target = { .sin_family = AF_INET };

	if (argc != 2 || inet_pton(AF_INET, argv[1], &target.sin_addr) != 1) {
		fprintf(stderr, "usage: %s <IPv4 address>\n", argv[0]);
		return 2;
	}

	/* SOCK_DGRAM needs no root. The kernel fills in the identifier and the checksum. */
	int fd = socket(AF_INET, SOCK_DGRAM, IPPROTO_ICMP);
	if (fd < 0) {
		perror("socket");
		return 1;
	}
	struct timeval timeout = { .tv_sec = 1 };
	setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &timeout, sizeof timeout);

	struct icmphdr request = { .type = ICMP_ECHO, .un.echo.sequence = htons(1) };
	struct icmphdr reply;
	double start = now_ms();

	if (sendto(fd, &request, sizeof request, 0, (struct sockaddr *)&target, sizeof target) < 0) {
		perror("sendto");
		close(fd);
		return 1;
	}
	ssize_t received = recv(fd, &reply, sizeof reply, 0);
	close(fd);
	if (received < (ssize_t)sizeof reply || reply.type != ICMP_ECHOREPLY) {
		fprintf(stderr, "no reply\n");
		return 1;
	}
	printf("reply from %s in %.2f ms\n", argv[1], now_ms() - start);
	return 0;
}
