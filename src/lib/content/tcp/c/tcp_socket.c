#include <errno.h>
#include <stdbool.h>
#include <stddef.h>
#include <sys/socket.h>
#include <sys/types.h>

/* Sends everything. Returns false if the connection failed. */
static bool send_all(int fd, const char *data, size_t length)
{
	while (length > 0) {
		/* Without MSG_NOSIGNAL, a closed connection would end the whole program. */
		ssize_t sent = send(fd, data, length, MSG_NOSIGNAL);
		if (sent < 0 && errno == EINTR)
			continue;
		if (sent < 0)
			return false;
		data += sent;
		length -= (size_t)sent;
	}
	return true;
}

/* Reads exactly length bytes. Returns false if the connection failed or ended before. */
static bool receive_all(int fd, char *buffer, size_t length)
{
	while (length > 0) {
		ssize_t received = recv(fd, buffer, length, 0);
		if (received < 0 && errno == EINTR)
			continue;
		if (received <= 0)
			return false; /* zero means that the other side sent its FIN */
		buffer += received;
		length -= (size_t)received;
	}
	return true;
}
