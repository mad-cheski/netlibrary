#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

#define TLS_CLIENT_HELLO 1
#define TLS_EXTENSION_SERVER_NAME 0
#define TLS_NAME_TYPE_HOST 0
#define TLS_MAX_NAME 256

/* The part of the message that was not read yet. */
struct reader {
	const uint8_t *next;
	size_t left;
};

/* Moves past some bytes and returns where they start, or NULL if there are not enough. */
static const uint8_t *take(struct reader *from, size_t count)
{
	if (count > from->left)
		return NULL;
	const uint8_t *start = from->next;
	from->next += count;
	from->left -= count;
	return start;
}

/* Reads a number of 1 to 3 bytes. */
static bool take_number(struct reader *from, size_t size, size_t *number)
{
	const uint8_t *bytes = take(from, size);
	if (!bytes)
		return false;
	*number = 0;
	for (size_t i = 0; i < size; i++)
		*number = *number << 8 | bytes[i];
	return true;
}

/* TLS writes the length in front of everything that varies in size. */
static bool take_block(struct reader *from, size_t length_size, struct reader *block)
{
	size_t length;
	if (!take_number(from, length_size, &length))
		return false;
	block->next = take(from, length);
	block->left = length;
	return block->next != NULL;
}

/* Finds which site a ClientHello asks for. */
static bool tls_server_name(const uint8_t *message, size_t length, char name[TLS_MAX_NAME])
{
	struct reader all = { message, length }, hello, skipped, extensions, extension, names, host;
	size_t type;

	if (!take_number(&all, 1, &type) || type != TLS_CLIENT_HELLO || !take_block(&all, 3, &hello))
		return false;
	if (!take(&hello, 2 + 32) ||		/* version and random */
	    !take_block(&hello, 1, &skipped) || /* session ID */
	    !take_block(&hello, 2, &skipped) || /* cipher suites */
	    !take_block(&hello, 1, &skipped) || /* compression methods */
	    !take_block(&hello, 2, &extensions))
		return false;

	while (take_number(&extensions, 2, &type) && take_block(&extensions, 2, &extension)) {
		if (type != TLS_EXTENSION_SERVER_NAME)
			continue;
		if (!take_block(&extension, 2, &names) || !take_number(&names, 1, &type) ||
		    type != TLS_NAME_TYPE_HOST || !take_block(&names, 2, &host))
			return false;
		/* A zero inside would make the name look shorter than it is. */
		if (host.left == 0 || host.left >= TLS_MAX_NAME || memchr(host.next, 0, host.left))
			return false;
		memcpy(name, host.next, host.left);
		name[host.left] = '\0';
		return true;
	}
	return false;
}
